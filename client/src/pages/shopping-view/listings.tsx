import { ProductFilter } from "@/components/shopping-view/filter";
import { ProductTile } from "@/components/shopping-view/productTile";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { FilterOptions, SortOptions } from "@/config";
import type { AddProductPayload } from "@/store/admin/product-slice";
import { fetchAllFilteredProducts } from "@/store/shop/productSlice";
import type { AppDispatch, Rootstate } from "@/store/store";
import { ArrowUpDownIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

export type FiltersState = Partial<Record<keyof typeof FilterOptions, string[]>>;


function createSearchParamsHelper(filterParams:any){
  const queryParams = [];

  for(const [key,value] of Object.entries(filterParams)){
    if(Array.isArray(value) && value.length >0){
      const paramValue = value.join(",");
      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
    }
  }
  return queryParams.join("&");
}


export const ProductListings = () => {
  const [sortValue, setSortValue] = useState("Relevance");
  const dispatch = useDispatch<AppDispatch>();
  const { productList }: any = useSelector<Rootstate>(
    (state: any) => state.shopProduct
  );
  const [filters, setFilters] = useState<FiltersState>({}); 
  const [searchParams,setSearchParams] = useSearchParams();
  
  

  const handleFilter = (getSectionId: string, getCurrentOption: string) => {
    let copyfilters:any = {...filters};
    const indexOfCurrentSectionId = Object.keys(copyfilters).indexOf(getSectionId);
    if(indexOfCurrentSectionId === -1){
      copyfilters = {...filters,
        [getSectionId]:[getCurrentOption]
      }
    }else{
      const indexOfCurrentOption = copyfilters[getSectionId].indexOf(getCurrentOption);
      if(indexOfCurrentOption=== -1){
        copyfilters[getSectionId].push(getCurrentOption);
      }
      else{
        copyfilters[getSectionId].splice(indexOfCurrentOption,1);
      }
    }
    setFilters(copyfilters);
    sessionStorage.setItem("filters",JSON.stringify(copyfilters))
  };
  
  useEffect(() => {
    setSortValue("price_low_high");
    const storedFilters = sessionStorage.getItem("filters");
    setFilters(storedFilters ? JSON.parse(storedFilters) : {});
  }, []);
  
  useEffect(()=>{
    if(filters && Object.keys(filters).length){
      const createQueryString = createSearchParamsHelper(filters);
      setSearchParams(new URLSearchParams(createQueryString));
    }
  },[filters])
  
  useEffect(() => {
    if(filters!==null || sortValue !== null){
      dispatch(fetchAllFilteredProducts({filterParams:filters,sortParams:sortValue as any}));
    }
  }, [dispatch,sortValue,filters]);
  
  
  console.log(filters,searchParams);
  console.log(sortValue);

  return (
 <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 p-4 w-full">
  {/* Filters panel (fixed / sticky) */}
  <div className="relative hidden lg:block">
    <div className="sticky top-4 flex flex-col gap-4">
      {/* Filter box */}
      <div className="h-[70vh] overflow-y-auto hide-scrollbar rounded-lg shadow-lg p-4 bg-accent/30 dark:bg-black/40">
        <ProductFilter filter={filters} handleFilter={handleFilter} 
        onClearAll={() => {
    setFilters({});
    sessionStorage.removeItem("filters");
  }}
        />
      </div>

      {/* Selected tags (aligned width) */}
      <div className="flex flex-wrap gap-2 p-2 bg-background rounded-lg shadow-sm border border-border">
        {Object.keys(filters).map((filterKey) =>
          (filters[filterKey as keyof typeof FilterOptions] || []).map((optionId: string) => {
            const option = FilterOptions[filterKey as keyof typeof FilterOptions].find(
              (o) => o.id === optionId
            );
            if (!option) return null;

            const tagColors: Record<string, string> = {
              gender: "bg-purple-50 text-purple-700 border-purple-100",
              category: "bg-yellow-50 text-yellow-700 border-yellow-100",
              size: "bg-blue-50 text-blue-700 border-blue-100",
              color: "bg-red-50 text-red-700 border-red-100",
              priceRange: "bg-green-50 text-green-700 border-green-100",
            };

            return (
              <div
                key={`${filterKey}-${optionId}`}
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border transition-colors
                  ${tagColors[filterKey] || "bg-muted text-muted-foreground border-border"}
                `}
              >
                <span className="capitalize">{option.label}</span>
                <button
                  onClick={() => handleFilter(filterKey, optionId)}
                  className="ml-1 text-muted-foreground/70 hover:text-foreground transition-colors"
                >
                  ×
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  </div>

  {/* Product listings (scrolls independently) */}
  <div className="bg-background rounded-lg shadow-lg p-4 flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-2rem)]">
    <div className="flex justify-between items-center">
      <h2 className="text-xl font-bold">All Products</h2>
      <div className="flex items-center gap-3">
        <span className="text-muted-foreground text-sm">
          {productList.length} products
        </span>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <ArrowUpDownIcon className="h-4 w-4" />
              <span className="capitalize">{sortValue || "Select"}</span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-[200px]">
            <DropdownMenuLabel>Sort Options</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup
              value={sortValue}
              onValueChange={(value) => setSortValue(value)}
            >
              {SortOptions.map((sortItem) => (
                <DropdownMenuRadioItem key={sortItem.id} value={sortItem.id}>
                  {sortItem.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>

    {productList.length>0?  
       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
      {productList.map((p: AddProductPayload) => (
        <ProductTile key={p._id} Product={p} />
      ))}
    </div>
    :
    <span>No products available</span>
    }
  </div>
</div>

  );
};

export default ProductListings;
