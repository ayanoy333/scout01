<template>
  <section class="panel">
    <h3>2. スカウト文一覧・状況確認</h3>
    
    <div class="form-group" style="margin-bottom: 20px; max-width: 400px;">
      <label for="status-filter">🔍 ステータスで絞り込み検索:</label>
      <select id="status-filter" v-model="selectedStatus" @change="fetchScouts">
        <option value="">すべて表示</option>
        <option value="DRAFT">下書き</option>
        <option value="PENDING_SALES">営業承認待ち</option>
        <option value="PENDING_ADMIN">管理者承認待ち</option>
        <option value="REJECTED">差戻し</option>
        <option value="APPROVED">管理者承認済（利用可能）</option>
      </select>
      <p v-if="currentRole === 'SALES' && !selectedStatus" style="font-size: 0.85rem; color: #d97706; margin: 5px 0 0 0;">
        ※営業ロールのため、デフォルトで「営業承認待ち」に絞り込んで表示しています。
      </p>
    </div>

    <div v-if="scouts.length === 0" style="padding: 20px; text-align: center; color: #64748b;">
      該当するスカウト文は現在ありません。
    </div>
    
    <div v-else style="display: flex; flex-direction: column; gap: 20px;">
      <ScoutCard 
        v-for="scout in scouts" 
        :key="scout.id" 
        :scout="scout" 
        :current-role="currentRole"
        @refresh="fetchScouts"
      />
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue';
import ScoutCard from './ScoutCard.vue';

// 親（App.vue）から現在のロールを受け取る
const props = defineProps({
  currentRole: {
    type: String,
    required: true
  }
});

const scouts = ref([]);
const selectedStatus = ref('');

// バックエンドからデータを取得する関数
async function fetchScouts() {
  try {
    let url = 'http://localhost:3000/api/scouts';
    
    // 営業ロールかつ選択なしなら自動的に営業承認待ちに絞り込む要件
    let targetStatus = selectedStatus.value;
    if (props.currentRole === 'SALES' && !targetStatus) {
      targetStatus = 'PENDING_SALES';
    }

    if (targetStatus) {
      url += `?status=${targetStatus}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error('一覧の取得に失敗しました');
    scouts.value = await response.json();
  } catch (error) {
    console.error(error);
  }
}

// 役割が変わったら、検索条件をリセットして再取得（営業の自動絞り込みなどを効かせるため）
watch(() => props.currentRole, () => {
  selectedStatus.value = '';
  fetchScouts();
});

// 外部からこのコンポーネントを再読込できるように公開（親から叩く用）
defineExpose({ fetchScouts });

// 初期起動時にデータ取得
onMounted(() => {
  fetchScouts();
});
</script>