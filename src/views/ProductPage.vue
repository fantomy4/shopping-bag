<script setup>
import {computed} from 'vue';
import {useRoute} from 'vue-router';
const route = useRoute();
import {useProductsStore} from '../stores/products.js';
const store = useProductsStore();

const product = computed(()=>{
    return store.findItem(route.params.id);
});

</script>

<template>
    <div class="item">
        <div class="photo"><img :src="product.image"></div>
        <div class="info">
            <div class="title">{{product.title}}</div>
            <div class="category">{{product.category}}</div>
            <div class="description">{{product.description}}</div>
            <div class="price">
            <span class="amount">US$ {{product.price.toFixed(2)}}</span>
            </div>
            <button 
                @click="store.addToBag(product.id)"
                v-if="!product.isInBag" 
                class="add-to-bag">
            Add to bag
            </button>
            <button 
                @click="store.removeFromBag(product.id)"
                v-else 
                class="add-to-bag remove">
            Remove from bag
            </button>
        </div> 
    </div>
</template>

<style lang="scss" scoped>

.item {
    position: relative;
    display: flex;
    justify-content: center;
    padding-top: 60px;

    .photo {
        border: 1px solid lightgrey;
        padding: 48px;
        img {
            max-width: 280px;
        }
    }

    .info {
        text-align: left;
        padding-left: 40px;
        .title {
            font-size: 28px;
        }

        .category {
            text-transform: capitalize;
            margin-top: 6px;
            font-size: 14px;
            background-color: lightgrey;
            display: inline-block;
            padding: 4px 10px;
            border-radius: 20px;
        }
        .description {
            font-size: 16px;
            margin-top: 12px;
        }

        .price {
            font-size: 32px;
            font-weight: 600;
            margin-top: 12px;
        }

        button.add-to-bag {
            margin-top: 12px;

            &.remove {
                text-align: left;
                padding-left: 0;
                color: #007bff;
            }
        }
    }
}

</style>