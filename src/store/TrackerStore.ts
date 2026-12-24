import { ArmorData } from "@/types/Armors";
import { MaterialData } from "@/types/Materials";
import { Upgrades } from "@/types/Upgrades";
import { create } from "zustand";
import { SortMethod, StatusFilter, UpgradesFilter } from "@/types/UserInterface";
import { sortMethods } from "@/components/armor/ArmorSort";

interface ITrackerStoreState {
    armors: ArmorData,
    materials: MaterialData,
    upgrades: Upgrades,
    materialsOpen: boolean,
    searchTerm: string,
    sortBy: SortMethod,
    sortDirection: number,
    statusFilter: StatusFilter,
    upgradesFilter: UpgradesFilter,
    hideMaxed: boolean,
    setArmors: (armors: ArmorData) => void,
    setMaterials: (materials: MaterialData) => void,
    setUpgrades: (upgrades: Upgrades) => void,
    setSearchTerm: (searchTerm: string) => void,
    setSortBy: (sortBy: SortMethod) => void,
    setSortDirection: (direction: number) => void,
    setMaterialsOpen: (open: boolean) => void,
    setStatusFilter: (statusFilter: StatusFilter) => void,
    setUpgradesFilter: (upgradesFilter: UpgradesFilter) => void,
    setHideMaxed: (hideMaxed: boolean) => void,
}

/**
 * The tracker store that holds all app data.
 * @type {UseBoundStore<Mutate<StoreApi<ITrackerStoreState>, []>>}
 */
export const trackerStore = create<ITrackerStoreState>(set => ({
    armors: {},
    materials: {},
    upgrades: {},
    materialsOpen: false,
    searchTerm: "",
    sortBy: sortMethods[0],
    sortDirection: 1,
    statusFilter: "all",
    upgradesFilter: "all",
    hideMaxed: false,
    setArmors: (armors) => set(state => ({ armors: armors })),
    setMaterials: (materials) => set(state => ({ materials: materials })),
    setUpgrades: (upgrades) => set(state => ({ upgrades: upgrades })),
    setSearchTerm: (searchTerm) => set(state => ({ searchTerm: searchTerm })),
    setSortBy: (sortBy) => set(state => ({ sortBy: sortBy })),
    setSortDirection: (direction) => set(state => ({ sortDirection: direction })),
    setMaterialsOpen: (open) => set(state => ({ materialsOpen: open })),
    setStatusFilter: (statusFilter) => set(state => ({ statusFilter: statusFilter })),
    setUpgradesFilter: (upgradesFilter) => set(state => ({ upgradesFilter: upgradesFilter })),
    setHideMaxed: (hideMaxed) => set(state => ({ hideMaxed: hideMaxed })),
}));