export const formatCurrency = (
  value: number | string | (number | string)[] | undefined
): string => {
  if (Array.isArray(value)) {
    value = value[0];
  }

  const numericValue = Number(value);

  if (isNaN(numericValue)) {
    return "R$ 0,00";
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(numericValue);
};




export const formatDate = (date: string | Date): string => {
const dataObj = date instanceof Date ? date : new Date(date);
return new Intl.DateTimeFormat("pt-BR").format(dataObj);
}