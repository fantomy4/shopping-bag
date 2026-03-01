<script setup>
import {useProductsStore} from '../stores/products.js';
const store = useProductsStore();
import BagItem from '../components/BagItem.vue';

</script>

<template>

<div>
    <div class="basket">
        <div v-if="store.productsInBag.length" class="items">
            <BagItem 
                v-for="product in store.productsInBag" 
                :key="product.id" 
                :product="product" />

            <div class="grand-total"> Grand Total: US$ {{store.grandTotal.toFixed(2)}}</div>
        </div>
        <p v-else>
            No items in the basket yet.
        </p>
    </div>
</div>

</template>

<style lang="scss" scoped>

.basket {
    padding: 60px 0;  
    .items {
      max-width: 800px;
      margin: auto;
        .grand-total {
            font-size: 24px;
            font-weight: bold;
            text-align: right;
            margin-top: 8px;
        }
  
    }
  
  }

</style>