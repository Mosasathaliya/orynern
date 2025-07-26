<template>
  <div class="dashboard-container">
    <h1>My Workflows</h1>
    <div v-if="loading">Loading workflows...</div>
    <div v-else-if="workflows.length === 0">No workflows found.</div>
    <div v-else class="workflow-list">
      <div v-for="workflow in workflows" :key="workflow.id" class="workflow-item">
        <h2>{{ workflow.name }}</h2>
        <p>Status: {{ workflow.status }}</p>
        <button @click="triggerWorkflow(workflow.id)">Trigger</button>
        <!-- Placeholder for view history button -->
        <button disabled>View History</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Dashboard',
  data() {
    return {
      loading: true,
      workflows: [] // Placeholder for workflow data
    };
  },
  created() {
    // Simulate fetching workflows
    setTimeout(() => {
      this.workflows = [
        { id: 1, name: 'Daily Report', status: 'active' },
        { id: 2, name: 'Email Summarizer', status: 'inactive' },
        { id: 3, name: 'Slack Notification', status: 'active' }
      ];
      this.loading = false;
    }, 1000); // Simulate a network request delay
  },
  methods: {
    triggerWorkflow(workflowId) {
      console.log(`Triggering workflow with ID: ${workflowId}`);
      // Placeholder for API call to trigger workflow
    }
  }
};
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
}

.workflow-list {
  display: grid;
  gap: 20px;
}

.workflow-item {
  border: 1px solid #ccc;
  padding: 15px;
  border-radius: 8px;
}

.workflow-item h2 {
  margin-top: 0;
}
</style>