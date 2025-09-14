const getCategories = async () => {
    const response = await fetch("https://dummyjson.com/products/search?q=phone&limit=1000");
    const data = await response.json();
    const categories = [...new Set(data.products.map(p => p.category))];
    return categories;
}

const getProducts = async () => {
    const response = await fetch("https://dummyjson.com/products/search?q=phone&limit=1000");
    const data = await response.json();
    return data.products;
}

export { getCategories, getProducts };