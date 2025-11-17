<template>
  <h5>Task List ({{ taskCountMessage }})</h5>
  <div v-if="sortedTasks.length === 0" class="alert alert-info">No tasks yet!</div>

  <ul v-else class="list-group">
    <li
      v-for="task in sortedTasks"
      :key="task.id"
      class="list-group-item d-flex justify-content-between align-items-center"
      :class="{ 'list-group-item-success': task.completed }"
    >
      <span
        :style="{ 'text-decoration': task.completed ? 'line-through' : 'none' }"
        @click="$emit('toggle', task.id)"
        style="cursor: pointer;"
      >
        {{ task.title }}
      </span>
      <div>
        <button class="btn btn-sm btn-warning me-2" @click="$emit('toggle', task.id)">
          {{ task.completed ? 'Undo' : 'Done' }}
        </button>
        <button class="btn btn-sm btn-danger" @click="$emit('delete', task.id)">Delete</button>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  tasks: {
    type: Array,
    required: true,
  },
});


defineEmits(['delete', 'toggle']);


const sortedTasks = computed(() => {

  return [...props.tasks].sort((a, b) => a.completed - b.completed);
});

const taskCountMessage = computed(() => {
    const total = props.tasks.length;
    const completed = props.tasks.filter(t => t.completed).length;
    return `Total: ${total}, Completed: ${completed}`;
});
</script>
