import { GET_PROPERTIES } from "@/apollo/user/query";
import { toCard } from "@/libs/propertyMapper";
import {
  GetPropertiesData,
  GetPropertiesVariables,
  PropertySort,
} from "@/libs/types/property/property";
import { useQuery } from "@apollo/client";

interface Options {
  page?: number; // nechanchi sahifa
  limit: number; // bitta sahifada nechta uy
  sort: PropertySort; // qaysi maydon bo'yicha tartiblash
}

// GET_PROPERTIES so'rovini yuboradigan umumiy hook.
// Bir xil kodni har bir komponentda takrorlamaslik uchun alohida yozilgan.
const useProperties = ({ page = 1, limit, sort }: Options) => {
  const { data, previousData, loading, error } = useQuery<
    GetPropertiesData,
    GetPropertiesVariables
  >(GET_PROPERTIES, {
    // Avval keshdagini ko'rsatadi, so'ng serverdan yangisini oladi
    fetchPolicy: "cache-and-network",
    variables: { input: { page, limit, sort, direction: "DESC", search: {} } },
  });

  // Yangi sahifa yuklanguncha oldingi ro'yxat ekranda turadi
  const result = (data ?? previousData)?.getProperties;

  return {
    list: result?.list.map(toCard) ?? [],
    total: result?.metaCounter?.[0]?.total ?? 0, // bazadagi jami uylar soni
    // Ro'yxat bo'sh bo'lganda ko'rsatiladigan matn
    message: error
      ? error.message
      : loading || !result
        ? "Loading..."
        : "No properties found",
  };
};

export default useProperties;
