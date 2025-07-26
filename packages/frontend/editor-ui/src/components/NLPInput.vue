<template>
  <div class="nlp-input">
    <input type="text" v-model="query" placeholder="Enter your command here..." @keyup.enter="parseQuery" />
    <button @click="parseQuery">Parse</button>
    <div v-if="result">AI Result: {{ result }}</div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'NLPInput',
  data() {
    return {
      query: '',
      result: ''
    };
  },
  methods: {
    async parseQuery() {
      try {
        const response = await axios.post('/api/genkit/parse-command', { query: this.query });
        this.result = response.data.result;
      } catch (error) {
        this.result = `Error: ${error}`;
      }
    }
  }
}
</script>

<style scoped>
.nlp-input {
  display: flex;
  flex-direction: column;
  padding: 10px;
  border: 1px solid #ccc;
  margin-bottom: 10px;
}

.nlp-input input {
  padding: 5px;
  margin-bottom: 5px;
}
</style>