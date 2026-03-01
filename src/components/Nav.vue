<script setup>
import {useProductsStore} from '../stores/products.js';
const store = useProductsStore();
</script>

<template>
    <div id="nav">
        <router-link class="nav-link" to="/">Home</router-link> -
        <router-link  class="nav-link" to="/basket">
            Shopping Bag 
            <span v-if="store.productsInBag.length">
                {{store.productsInBag.length}}
            </span>
        </router-link> 
    </div>
</template>

<style lang="scss">
#nav {
  padding: 16px 0;
  position: fixed;
  z-index: 1;
  top: 0;
  left: 0;
  width: 100%;
  font-size: 20px;
  text-align: center;
  background-color: rgb(37, 37, 37);
  color: white;


  a {
    color: white;
    text-decoration: none;
  }

  .nav-link {
    position: relative;

    span {
      position: absolute;
      top: -4px;
      right: -16px;
      font-size: 12px;
      background-color: red;
      border-radius: 10px;
      width: 16px;
      height: 16px;
    }
  }
}</style>