let productService;

class ProductService {

    photos = [];


    filter = {
        cat: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        subCategory: undefined,
        queryString: () => {
            let qs = "";
            if(this.filter.cat){ qs = `cat=${this.filter.cat}`; }
            if(this.filter.minPrice)
            {
                const minP = `minPrice=${this.filter.minPrice}`;
                if(qs.length>0) {   qs += `&${minP}`; }
                else { qs = minP; }
            }
            if(this.filter.maxPrice)
            {
                const maxP = `maxPrice=${this.filter.maxPrice}`;
                if(qs.length>0) {   qs += `&${maxP}`; }
                else { qs = maxP; }
            }
            if(this.filter.subCategory)
            {
                const sub = `subCategory=${this.filter.subCategory}`;
                if(qs.length>0) {   qs += `&${sub}`; }
                else { qs = sub; }
            }

            return qs.length > 0 ? `?${qs}` : "";
        }
    }

    constructor() {
        this.photosPromise = axios
            .get("./images/products/photos.json?v=3")
            .then(response => {
                this.photos = response.data;
            });
    }

    hasPhoto(photo){
        return this.photos.filter(p => p == photo).length > 0;
    }

    addCategoryFilter(cat)
    {
        if(cat == 0) this.clearCategoryFilter();
        else this.filter.cat = cat;
    }

    addMinPriceFilter(price)
    {
        if(price == 0 || price == "") this.clearMinPriceFilter();
        else this.filter.minPrice = price;
    }

    addMaxPriceFilter(price)
    {
        if(price == 0 || price == "") this.clearMaxPriceFilter();
        else this.filter.maxPrice = price;
    }

    addSubcategoryFilter(subCategory)
    {
        if(subCategory == "") this.clearSubcategoryFilter();
        else this.filter.subCategory = subCategory;
    }

    clearCategoryFilter()
    {
        this.filter.cat = undefined;
    }

    clearMinPriceFilter()
    {
        this.filter.minPrice = undefined;
    }

    clearMaxPriceFilter()
    {
        this.filter.maxPrice = undefined;
    }

    clearSubcategoryFilter()
    {
        this.filter.subCategory = undefined;
    }

    loadMaxPrice()
    {
        //add to load prices at the begining
        console.log("loadMaxPrice is running");
        axios.get(`${config.baseUrl}/products`)
            .then(response => {

                const products = response.data;

                if (!Array.isArray(products) || products.length === 0) {
                    return;
                }

                const highestPrice = Math.max(
                    ...products.map(product => Number(product.price) || 0)
                );

                const maxPrice = Math.max(1, Math.ceil(highestPrice));
                const maxSlider = document.getElementById("max-price");
                const minSlider = document.getElementById("min-price");
                const maxLabel = document.getElementById("max-price-display");

                if (maxSlider) {
                    maxSlider.max = maxPrice;
                    maxSlider.value = maxPrice;
                }

                if (minSlider) {
                    minSlider.max = maxPrice;
                }

                if (maxLabel) {
                    maxLabel.innerText = maxPrice;
                }
            })
            .catch(error => {
                console.error("Failed to load maximum price", error);
            });
    }

    search()
    {
        const url = `${config.baseUrl}/products${this.filter.queryString()}`;

        Promise.all([
            this.photosPromise,
            axios.get(url)
        ])
            .then(([, response]) => {
                 let data = {};
                 data.products = response.data;

                 data.products.forEach(product => {
                     if(!this.hasPhoto(product.imageUrl))
                     {
                         product.imageUrl = "no-image.jpg";
                     }
                 })

                 templateBuilder.build('product', data, 'content', this.enableButtons);

             })
            .catch(error => {

                const data = {
                    error: "Searching products failed."
                };

                templateBuilder.append("error", data, "errors")
            });
    }

    enableButtons()
    {
        const buttons = [...document.querySelectorAll(".add-button")];

        if(userService.isLoggedIn())
        {
            buttons.forEach(button => {
                button.classList.remove("invisible")
            });
        }
        else
        {
            buttons.forEach(button => {
                button.classList.add("invisible")
            });
        }
    }

}


document.addEventListener('DOMContentLoaded', () => {
    productService = new ProductService();

});
