<template>
  <div class="w-full overflow-x-auto md:max-w-[80%] border-b-1 border-gray-300">
    <div class="flex md:gap-3 px-4 py-4 w-max mx-auto">
      <FilterComponent link="" icon="ic:sharp-shopping-bag" text="Flash Sale" iconClass="text-orange-600"/>
      <FilterComponent link="" icon="ic:outline-maps-home-work" text="Furniture" iconClass="text-green-600"/>
      <FilterComponent link="" icon="ic:outline-phonelink-setup" text="Credits and Data" iconClass="text-violet-800"/>
      <FilterComponent link="" icon="ic:baseline-airplane-ticket" text="Ticket" iconClass="text-blue-400"/>
      <FilterComponent link="" icon="ic:outline-drive-eta" text="Otomotif" iconClass="text-blue-800"/>
      <FilterComponent link="" icon="ic:round-medical-information" text="Medichine" iconClass="text-red-600"/>
      <FilterComponent link="" icon="ic:baseline-drive-file-rename-outline" text="School Attribute" iconClass="text-gray-600"/>
      <FilterComponent link="" icon="ic:baseline-print" text="Office" iconClass="text-blue-600"/>
    </div>
  </div>
</template>

<script setup>
import FilterComponent from "./FilterComponent.vue";
</script>