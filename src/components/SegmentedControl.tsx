import { RadioGroup } from "@headlessui/react";
import { ClassNames } from "@/utils/utils";

export type SegmentedOption<T extends string> = {
    name: string,
    value: T,
}

interface ISegmentedControlProps<T extends string> {
    label: string,
    options: SegmentedOption<T>[],
    value: T,
    onChange: (value: T) => void,
}

export const SegmentedControl = <T extends string>({ label, options, value, onChange }: ISegmentedControlProps<T>) => {
    return (
        <RadioGroup value={value} onChange={onChange}
                    className="flex w-full flex-col items-start gap-1 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
            <RadioGroup.Label className="text-sm">{label}</RadioGroup.Label>
            <div className="flex w-full rounded-lg bg-white/10 p-0.5 sm:w-auto">
                {options.map(option => (
                    <RadioGroup.Option
                        key={option.value}
                        value={option.value}
                        className={({ checked }) => ClassNames(
                            "flex h-9 flex-auto cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-md px-2 text-xs font-medium transition-colors sm:h-7 sm:px-2.5",
                            "focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400",
                            checked ? "bg-neutral-600 text-white shadow-sm" : "text-neutral-300 hover:text-white"
                        )}
                    >
                        {option.name}
                    </RadioGroup.Option>
                ))}
            </div>
        </RadioGroup>
    );
};
