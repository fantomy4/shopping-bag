<script setup>
import {useProductsStore} from '../stores/products.js';
const store = useProductsStore();
const props = defineProps(['product']);
</script>

<template>
   <div class="item">
        <div @click="store.removeFromBag(product.id)" class="remove">Remove item</div>
        <div class="photo"><img :src="product.image"></div>
        <div class="description">{{product.title}}</div>
        <div class="price">
            <span class="quantity-area">
                <button :disabled="product.quantity <= 1" @click="store.changeQuantity(product.id, -1)">
                    -
                </button>
                <span class="quantity">{{product.quantity}}</span>
                <button @click="store.changeQuantity(product.id, 1)">
                    +
                </button>
            </span>
            <span class="amount">US$ {{(product.quantity * product.price).toFixed(2)}}</span>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.item {
    display: flex;
    justify-content: space-between;
    padding: 40px 0;
    border-bottom: 1px solid lightgrey;
    position: relative;

    .remove {
        position: absolute;
        top: 8px;
        right: 0;
        font-size: 14px;
        text-decoration: underline;
        cursor: pointer;
    }

    .quantity-area {
        margin: 8px auto;
        height: 14px;

        button {
        width: 16px;
        height: 16px;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        }

        .quantity {
        font-size: 18px;
        margin: 0 4px;
        }
    }

    .photo {
        img {
        max-width: 80px;
        }
    }

    .description {
        padding-left: 10px;
        box-sizing: border-box;
        font-size: 18px;

    }

    .price {
        .amount {
        font-size: 18px;
        margin-left: 8px;
        vertical-align: middle;

        }
    }
}

</style>