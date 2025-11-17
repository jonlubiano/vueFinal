<template>
  <form @submit.prevent="handleSubmit" class="p-3 mb-4 border rounded shadow-sm bg-light">
    <h5 class="mb-3">Add New Task</h5>
    <div class="input-group">
      <input
        type="text"
        class="form-control"
        placeholder="Task title..."
        v-model="newTaskTitle"
        required
      />
      <button type="submit" class="btn btn-primary">Add Task</button>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue';

const emit = defineEmits(['add']);


const newTaskTitle = ref('');

const handleSubmit = () => {
  if (newTaskTitle.value.trim()) {

    emit('add', newTaskTitle.value.trim());
    newTaskTitle.value = '';
  }
};
</script>
