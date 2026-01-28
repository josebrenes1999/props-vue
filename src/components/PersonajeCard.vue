<template>
    <div id="personaje-card">
        <h2>{{ nombre }}</h2>
        <img :src="imagen">
    </div>
</template>

<script setup>
    defineProps({
        nombre: String,
        imagen: String,
    })
</script>

<style>

</style>