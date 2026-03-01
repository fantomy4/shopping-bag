<script setup>
import Nav from './components/Nav.vue';
import Home from './views/Home.vue';
import {useProductsStore} from './stores/products.js';
const store = useProductsStore();

</script>

<template>
  <Nav />
    
  <router-view />

</template>

<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  max-width: 1080px;
  margin: 120px auto;
}



button.add-to-bag {
  color: #fff;
  background-color: #007bff;
  border: 1px solid #007bff;
  border-radius: 100px;
  font-size: 16px;
  font-weight: 400;
  text-align: center;
  padding: 8px 16px;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }

  &.remove {
    background-color: transparent;
    border: none;
    color: black;
    text-decoration: underline;
  }
}




</style>
