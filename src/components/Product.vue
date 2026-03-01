<script setup>

const props = defineProps(['product']);
import {useProductsStore} from '../stores/products.js';
const store = useProductsStore();

</script>

<template>
    <router-link tag="div" :to="'/product/' + product.id" class="product" :class="{inBag : product.isInBag}">
        <div class="product-image" :style="{'background-image': 'url(' + product.image + ')'}"></div>
        <h4>{{ product.title }}</h4>
        <p class="price">US$ {{ product.price.toFixed(2) }}</p>
        <button 
            v-if="!product.isInBag"
            @click.prevent="store.addToBag(product.id)" 
            class="add-to-bag">
            Add to bag
        </button>
        <button 
            v-else
            @click.prevent="store.removeFromBag(product.id)" 
            class="add-to-bag remove">
            Remove from bag
        </button>
    </router-link>
</template>

<style lang="scss" scoped>

.product {
    display: flex;
    flex-direction: column;
    flex: 0 0 30%;
    box-sizing: border-box;  
    box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2);
    padding: 16px;
    margin: 12px;
    height: 360px;
    align-items: center;
    justify-content: space-between;
    text-decoration: none;
    color: black;

    @media only screen and (max-width: 769px) {
    flex: 0 0 40%;
    }

    @media only screen and (max-width: 640px) {
    flex: 0 0 90%;
    }

    &.inBag {
    border: 1px solid #007bff;
    }
    
    .product-image {
    width: 160px;
    height: 140px;
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    }
    h4 {
    font-size: 16px;
    max-width: 60%;
    font-weight: normal;
    margin: 12px auto;
    }

    p.price {
    font-size: 24px;
    font-weight: bold;
    margin: 12px auto;
    }
}
</style>