import { trackerStore } from "@/store/TrackerStore";
import { ChangeEvent } from "react";
import { Toggle } from "@/components/Toggle";
import { SegmentedControl, SegmentedOption } from "@/components/SegmentedControl";
import { ArmorSort } from "@/components/armor/ArmorSort";
import { ClassNames, focusStyles } from "@/utils/utils";
import { StatusFilter, UpgradesFilter } from "@/types/UserInterface";

const statusOptions: SegmentedOption<StatusFilter>[] = [
    { name: "All", value: "all" },
    { name: "Obtained", value: "obtained" },
    { name: "Not Obtained", value: "notObtained" },
];
const upgradesOptions: SegmentedOption<UpgradesFilter>[] = [
    { name: "All", value: "all" },
    { name: "Upgradeable", value: "upgradeable" },
    { name: "Not Upgradeable", value: "notUpgradeable" },
];

export const ArmorFilters = () => {
    const { searchTerm, setSearchTerm } = trackerStore();
    const { statusFilter, setStatusFilter } = trackerStore();
    const { upgradesFilter, setUpgradesFilter } = trackerStore();
    const { hideMaxed, setHideMaxed } = trackerStore();

    const searchChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    return (
        <div
            className="mx-auto mb-4 flex flex-wrap items-center gap-4 rounded bg-neutral-800 text-center armor-filters-container p-2.5 m-h-[50px]"
        >
            <input type="text"
                   className={ClassNames("text-sm block h-8 w-full sm:w-64 rounded border-0 border-black bg-white p-2 text-black sm:inline-block", focusStyles)}
                   placeholder="Search armors" aria-label="Search armors" value={searchTerm} onChange={searchChangeHandler} />
            <ArmorSort />
            <SegmentedControl label="Status" options={statusOptions} value={statusFilter} onChange={setStatusFilter} />
            <SegmentedControl label="Upgrades" options={upgradesOptions} value={upgradesFilter} onChange={setUpgradesFilter} />
            <div className="flex items-center gap-2 text-sm">
                Hide Maxed
                <Toggle label="Hide Maxed" value={hideMaxed} onObtainedChange={setHideMaxed} />
            </div>
        </div>
    );
};