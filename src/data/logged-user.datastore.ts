import { IMenuBranch } from "@/interfaces/common/side-menu-props";
import { IProfile } from "@/interfaces/user/user";

export class LoggedUserDataStore {
  private static instance: LoggedUserDataStore;
  private user: IProfile | null = null;
  private selectedBranch: IMenuBranch | null = null;
  private listeners: ((branch: IMenuBranch | null) => void)[] = [];
  private branchUpdateListeners: ((branchId: number, name: string) => void)[] =
    [];
  private availableBranches: IMenuBranch[] = [];
  private availableBranchesListeners: ((branches: IMenuBranch[]) => void)[] =
    [];

  private constructor() {
    // Load selected branch from localStorage if available
    const storedBranch =
      typeof window !== "undefined"
        ? localStorage.getItem("selectedBranch")
        : null;
    if (storedBranch) {
      try {
        this.selectedBranch = JSON.parse(storedBranch);
      } catch (e) {
        console.error("Failed to parse stored branch", e);
      }
    }
  }

  // Get singleton instance
  public static getInstance(): LoggedUserDataStore {
    if (!LoggedUserDataStore.instance) {
      LoggedUserDataStore.instance = new LoggedUserDataStore();
    }
    return LoggedUserDataStore.instance;
  }

  // Get user profile
  public getUser(): IProfile | null {
    return this.user;
  }

  // Set user profile
  public setUser(user: IProfile | null): void {
    this.user = user;
  }

  // Update user profile
  public updateUser(newData: Partial<IProfile>): void {
    if (this.user) {
      this.user = { ...this.user, ...newData };
    }
  }

  // Set selected branch via the switcher
  public setSelectedBranch(branch: IMenuBranch) {
    this.selectedBranch = branch;
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedBranch", JSON.stringify(branch));
    }
    this.listeners.forEach((callback) => callback(branch));
  }

  public getSelectedBranch() {
    return this.selectedBranch;
  }

  public clearSelectedBranch() {
    this.selectedBranch = null;

    if (typeof window !== "undefined") {
      localStorage.removeItem("selectedBranch");
    }

    // Notify all subscribers that no company is selected.
    this.listeners.forEach((callback) => callback(null));
  }

  // Clear user profile
  public clearUser(): void {
    this.user = null;
    this.clearAvailableBranches();
    this.clearSelectedBranch();
  }

  public subscribe(callback: (branch: IMenuBranch | null) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  public subscribeToBranchUpdate(
    callback: (branchId: number, name: string) => void,
  ) {
    this.branchUpdateListeners.push(callback);
    return () => {
      this.branchUpdateListeners = this.branchUpdateListeners.filter(
        (cb) => cb !== callback,
      );
    };
  }

  public updateSelectedBranchDisplay(
    branchId: number,
    branchNameCode: string,
    showName: boolean,
  ): void {
    if (!branchNameCode) return;

    const parts = branchNameCode.split("-");
    const name = parts[0]?.trim() || "";
    const code = parts.slice(1).join("-").trim() || "";

    const displayName = showName ? name : code;

    // Notify branch update listeners to update branches array
    this.branchUpdateListeners.forEach((callback) =>
      callback(branchId, displayName),
    );

    // If this is the selected branch, update it too
    if (this.selectedBranch && this.selectedBranch.id === branchId) {
      const updatedBranch = {
        ...this.selectedBranch,
        name: displayName,
      };
      this.selectedBranch = updatedBranch;
      if (typeof window !== "undefined") {
        localStorage.setItem("selectedBranch", JSON.stringify(updatedBranch));
      }
      this.listeners.forEach((callback) => callback(updatedBranch));
    }
  }

  public getAvailableBranches(): IMenuBranch[] {
    return this.availableBranches;
  }

  public setAvailableBranches(branches: IMenuBranch[]): void {
    this.availableBranches = branches;

    this.availableBranchesListeners.forEach((callback) => {
      callback(branches);
    });
    // Validate the currently selected company.
    const selectedBranch = this.selectedBranch;

    const matchingBranch = selectedBranch
      ? branches.find((branch) => branch.id === selectedBranch.id)
      : null;

    if (matchingBranch) {
      this.setSelectedBranch(matchingBranch);
    } else if (branches.length > 0) {
      this.setSelectedBranch(branches[0]);
    } else {
      this.clearSelectedBranch();
    }
  }

  public subscribeToAvailableBranches(
    callback: (branches: IMenuBranch[]) => void,
  ): () => void {
    this.availableBranchesListeners.push(callback);

    return () => {
      this.availableBranchesListeners = this.availableBranchesListeners.filter(
        (listener) => listener !== callback,
      );
    };
  }

  public clearAvailableBranches(): void {
    this.availableBranches = [];

    // Notify subscribers that the company list is now empty.
    this.availableBranchesListeners.forEach((callback) => {
      callback([]);
    });
  }
}
