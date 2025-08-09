export const addFormatIndonesianCurrency = (num) => {
    if (num === null || isNaN(num)) return ""

    const numStr = num.toString()
    const parts = numStr.split(".")

    let integerPart = parts[0]
    const decimalPart = parts[1]

    integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".")

    return decimalPart
        ? `${integerPart},${decimalPart}`
        : integerPart
}

export const addFormatRp = (num) => {
    const formatted = addFormatIndonesianCurrency(num)
    return formatted ? `Rp ${formatted}` : ""
}

export function prepareIncomeLineChartData(transactions) {

    const grouped = {};

    transactions
        .filter(t => {
            const filtered = transactions.filter(
                t => t.type?.toLowerCase().trim() === "income"
            );
            if (!filtered) console.warn("-- Skipped (not income):", t);
            return filtered;
        })
        .forEach(t => {
            const dateKey = new Date(t.date).toISOString().split("T")[0];

            if (!grouped[dateKey]) {
                grouped[dateKey] = {
                    date: dateKey,
                    items: [],
                    totalAmount: 0,
                    month: new Date(t.date).toLocaleString('en-US', {day: 'numeric', month: 'short'})
                };
            }

            grouped[dateKey].items.push(t);
            grouped[dateKey].totalAmount += Number(t.amount);
        });

    const result = Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date));

    console.log("📊 Final grouped & sorted data:", JSON.stringify(result, null, 2));
    return result;
}

export function prepareExpanseLineChartData(transactions) {

    const grouped = {};

    transactions
        .filter(t => {
            const filtered = transactions.filter(
                t => t.type?.toLowerCase().trim() === "expanse"
            );
            if (!filtered) console.warn("-- Skipped (not expanse):", t);
            return filtered;
        })
        .forEach(t => {
            const dateKey = new Date(t.date).toISOString().split("T")[0];

            if (!grouped[dateKey]) {
                grouped[dateKey] = {
                    date: dateKey,
                    items: [],
                    totalAmount: 0,
                    month: new Date(t.date).toLocaleString('en-US', {day: 'numeric', month: 'short'})
                };
            }

            grouped[dateKey].items.push(t);
            grouped[dateKey].totalAmount += Number(t.amount);
        });

    const result = Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date));

    console.log("📊 Final grouped & sorted data:", JSON.stringify(result, null, 2));
    return result;
}



