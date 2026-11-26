"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { useAuth } from "@/contexts/auth.context";
import { IMenuBranch } from "@/interfaces/common/side-menu-props";
import { LoggedUserDataStore } from "@/data/logged-user.datastore";
import companyService from "@/services/company.service";

interface ActiveCompanyContextType {
  activeCompany: IMenuBranch | null;
  activeCompanyId: number | null;
  availableCompanies: IMenuBranch[];
  isLoadingCompanies: boolean;
  companyLoadError: string | null;
  refreshCompanies: () => Promise<void>;
}

const ActiveCompanyContext = createContext<
  ActiveCompanyContextType | undefined
>(undefined);

export function ActiveCompanyProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [activeCompany, setActiveCompany] = useState<IMenuBranch | null>(null);

  const [availableCompanies, setAvailableCompanies] = useState<IMenuBranch[]>(
    [],
  );

  const [isLoadingCompanies, setIsLoadingCompanies] = useState(true);

  const [companyLoadError, setCompanyLoadError] = useState<string | null>(null);

  // Subscribe to the shared store.
  useEffect(() => {
    const store = LoggedUserDataStore.getInstance();

    const unsubscribeSelected = store.subscribe((company) => {
      setActiveCompany(company);
    });

    const unsubscribeAvailable = store.subscribeToAvailableBranches(
      (companies) => {
        setAvailableCompanies(companies);
      },
    );

    // Initialize state from the store.
    setActiveCompany(store.getSelectedBranch());
    setAvailableCompanies(store.getAvailableBranches());

    return () => {
      unsubscribeSelected();
      unsubscribeAvailable();
    };
  }, []);

  // Fetch companies only when authentication is ready.
  const refreshCompanies = useCallback(async () => {
    if (!isAuthenticated || isAuthLoading) {
      return;
    }

    try {
      setIsLoadingCompanies(true);
      setCompanyLoadError(null);

      const companies = await companyService.getAllowedCompanies();

      const branches: IMenuBranch[] = companies.map((company) => ({
        id: company.id,
        name: company.name,
        description: company.description ?? undefined,
      }));

      LoggedUserDataStore.getInstance().setAvailableBranches(branches);
    } catch (error) {
      console.error("Failed to load allowed companies:", error);
      setCompanyLoadError("Unable to load your assigned companies.");
      throw error;
    } finally {
      setIsLoadingCompanies(false);
    }
  }, [isAuthenticated, isAuthLoading]);

  // React to login, logout, and authentication restoration.
  useEffect(() => {
    if (isAuthLoading) {
      return;
    }

    let isCurrentRequest = true;

    if (!isAuthenticated) {
      const store = LoggedUserDataStore.getInstance();

      store.clearAvailableBranches();
      store.clearSelectedBranch();

      setIsLoadingCompanies(false);
      setCompanyLoadError(null);
      return () => {
        isCurrentRequest = false;
      };
    }

    const loadCompanies = async () => {
      try {
        setIsLoadingCompanies(true);
        setCompanyLoadError(null);

        const companies = await companyService.getAllowedCompanies();

        if (!isCurrentRequest) return;

        const branches: IMenuBranch[] = companies.map((company) => ({
          id: company.id,
          name: company.name,
          description: company.description ?? undefined,
        }));

        LoggedUserDataStore.getInstance().setAvailableBranches(branches);
      } catch (error) {
        if (!isCurrentRequest) return;

        console.error("Failed to load companies:", error);

        setCompanyLoadError("Unable to load your assigned companies.");
      } finally {
        if (isCurrentRequest) {
          setIsLoadingCompanies(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isCurrentRequest = false;
    };
  }, [isAuthenticated, isAuthLoading]);

  const activeCompanyId = activeCompany?.id ?? null;

  return (
    <ActiveCompanyContext.Provider
      value={{
        activeCompany,
        activeCompanyId,
        availableCompanies,
        isLoadingCompanies,
        companyLoadError,
        refreshCompanies,
      }}
    >
      {children}
    </ActiveCompanyContext.Provider>
  );
}

export function useActiveCompany() {
  const context = useContext(ActiveCompanyContext);

  if (!context) {
    throw new Error(
      "useActiveCompany must be used within ActiveCompanyProvider",
    );
  }

  return context;
}
