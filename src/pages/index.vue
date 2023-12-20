<template lang="pug">
q-card.bg-grey-2.shadow-1
  q-card-section.text-subtitle1.text-weight-bold
    .text-grey-8 text
    .text-red-7 red
    .text-blue-8 blue
    .text-green-7 green
    .text-purple-6 purple
    .text-teal-6 teal
    .text-indigo-5 indigo
    .text-orange-8 orange
  q-card-section
    div(ref="telegram") {{ obj }}
</template>

<script setup>
const obj = ref({
  foo: 'bar',
})
</script>
