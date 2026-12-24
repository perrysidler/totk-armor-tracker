import { trackerStore } from "@/store/TrackerStore";
import { upgradeRupeeCosts } from "@/utils/utils";

export const RupeeTotals = () => {
    const { armors } = trackerStore();

    const total = Object.values(armors)
        .filter(armor => armor.obtained && armor.isUpgradable)
        .flatMap(armor => upgradeRupeeCosts.slice(armor.currentLevel))
        .reduce((sum, cost) => sum + cost, 0);

    if (total === 0)
        return null;

    return (
        <span className="ml-auto mr-3 whitespace-nowrap">
            <span className="sm:hidden">Rupees: </span>
            <span className="hidden sm:inline">Rupees needed: </span>
            {total.toLocaleString("en-US")}
        </span>
    );
};
