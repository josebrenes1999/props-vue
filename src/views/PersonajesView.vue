<template>
    <div>
        <h1>Mis Personajes</h1>
        <PersonajeCard v-for="(personaje, indice) in personajes" :key="indice" :nombre="personaje.nombre" :imagen="personaje.imagen"/>
    </div>
</template>

<script setup>
import PersonajeCard from '@/components/PersonajeCard.vue';
import {ref} from 'vue'
import img332 from '@/assets/332.jpeg'
import img343 from '@/assets/343.jpeg'
import img717 from '@/assets/717.jpeg'

const personajes = [
    { nombre: 'Stacy', imagen: img332},
    { nombre: 'Tammy Guetermann', imagen: img343},
    { nombre: 'Planetina', imagen: img717}
]
</script>
