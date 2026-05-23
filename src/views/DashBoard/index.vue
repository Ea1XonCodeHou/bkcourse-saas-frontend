<template>
  <div class="dashboard">
    <iframe
      :src="dashboardUrl"
      class="dashboard-frame">
    </iframe>
  </div>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      dashboardUrl: 'https://apps.ce.bktencent.com/bk-vision/embed/?uid=WYkUZHQ8qidTAH9BThMqdS&bk_app_id=&bk_app_list=[\'bkvision-eaxon\']&name=&show_copyright=True&watermark=True&time_readonly=False&show_time=True&show_refresh=True&start_time=now/d&end_time=now/d&preview=False&hide_toolbox=False&hide_filter=False&panels=&refresh=False',
    };
  },
  created() {
  },
  methods: {
  },
};
</script>

<style scoped>
.dashboard {
  height: calc(100vh - 170px);
  min-height: 720px;
}

.dashboard-frame {
  width: 100%;
  height: 100%;
  border: 1px solid rgb(220, 222, 229);
}
</style>
