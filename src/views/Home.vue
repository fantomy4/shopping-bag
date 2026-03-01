<script setup>
import Product from '../components/Product.vue'

import {useProductsStore} from '../stores/products.js';
const store = useProductsStore();

</script>

<template>
<div class="home">

    <div class="products">

        <Product v-for="product in store.products" :key="product.id" :product="product" />
       
    </div>
</div>
</template>

<style lang="scss" scoped>

.home {
  
  .products {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;

  }

}

</style>