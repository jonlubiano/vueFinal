<template>
  <div class="mt-4">
    <h1>Task Management Dashboard</h1>


    <TaskForm @add="addTask" />

    <TaskList :tasks="tasks" @delete="deleteTask" @toggle="toggleTaskStatus" />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import TaskForm from '../components/TaskForm.vue';
import TaskList from '../components/TaskList.vue';


const tasks = ref([]);
const STORAGE_KEY = 'vue-task-manager-tasks';


onMounted(() => {
  const storedTasks = localStorage.getItem(STORAGE_KEY);
  if (storedTasks) {
    tasks.value = JSON.parse(storedTasks);
  }
});

watch(tasks, (newTasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
}, { deep: true });


const addTask = (title) => {
  tasks.value.unshift({
    id: Date.now(),
    title: title,
    completed: false
  });
};

const toggleTaskStatus = (id) => {
  const index = tasks.value.findIndex(t => t.id === id);
  if (index !== -1) {
    tasks.value[index].completed = !tasks.value[index].completed;
  }
};

const deleteTask = (id) => {
  tasks.value = tasks.value.filter(t => t.id !== id);
};
</script>
