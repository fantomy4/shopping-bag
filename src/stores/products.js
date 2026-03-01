import {defineStore} from 'pinia';
import {ref, computed} from 'vue';

export const useProductsStore = defineStore('products', () => {
    
    let products = ref([]);

    const productsInBag = computed(()=>{
        return products.value.filter(product => product.isInBag);
    });

    const grandTotal = computed(()=>{
        let total = 0;
        products.value.filter(product => product.isInBag).forEach(product => {
            total += product.price * product.quantity;
        });
        return total;
    });

    function getProducts(){
        fetch('https://fakestoreapi.com/products/')
            .then(res=>res.json())
            .then(data=>{
                products.value = data;
            })
            .catch((error) => {
                console.log(error);
            })
    }

    function addToBag(id) {
        products.value.forEach(product => {
            if(id === product.id) {
                product.isInBag = true;
                product.quantity = 1;
            }
        });
    }

    function removeFromBag(id) {
        if(confirm("Remove item from bag?")){
            products.value.forEach(product => {
                if(id === product.id) {
                    product.isInBag = false;
                }
            });
        }
    }

    function changeQuantity(id, increment){
        products.value.forEach(product => {
            if(id === product.id) {
                product.quantity += increment;
            }
        });
    }

    function findItem(id) {
        return products.value.find(product => product.id == id);
    }

    getProducts();
    
    return { 
        products, 
        getProducts, 
        addToBag, 
        removeFromBag,
        productsInBag,
        changeQuantity,
        grandTotal,
        findItem
    }
  })