import { FilterOptions } from "@/config";
import { Fragment } from "react";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Button } from "../ui/button";

export const ProductFilter = ({ filter, handleFilter, onClearAll }: any) => {
  return (
    <div className="bg-background rounded-lg shadow-sm">
      {/* Header with Clear All */}
      <div className="flex items-center justify-between p-3 border-b">
        <h2 className="text-base font-semibold text-foreground">Filters</h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs text-muted-foreground hover:text-foreground"
          onClick={onClearAll}
        >
          Clear all
        </Button>
      </div>

      <div className="space-y-3 mt-3 px-3 pb-3">
        {(Object.keys(FilterOptions) as (keyof typeof FilterOptions)[]).map(
          (filterKey) => (
            <Fragment key={filterKey}>
              <div className="bg-background rounded-md border border-border/60 p-3 shadow-sm">
                <h3 className="text-sm font-medium capitalize mb-2 text-muted-foreground">
                  {filterKey}
                </h3>
                <div className="grid gap-1.5">
                  {FilterOptions[filterKey].map((option) => (
                    <Label
                      key={option.id}
                      className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground hover:text-foreground"
                    >
                      <Checkbox
                        value={option.id}
                        onCheckedChange={() => handleFilter(filterKey, option.id)}
                        checked={
                          filter?.[filterKey]?.includes(option.id) ?? false
                        }
                        className="h-3.5 w-3.5"
                      />
                      {option.label}
                    </Label>
                  ))}
                </div>
              </div>
            </Fragment>
          )
        )}
      </div>
    </div>
  );
};
