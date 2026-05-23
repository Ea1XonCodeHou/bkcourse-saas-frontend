/**
 * @file app store
 * @author
 */

import http from '@/api';
import queryString from 'query-string';

const normalizeBackendPrefix = (rawPrefix) => {
  let prefix = (rawPrefix || '').trim();
  if (!prefix || prefix === 'undefined' || prefix.includes('{{') || prefix.includes('}}')) {
    return '';
  }

  prefix = prefix.replace(/\/+$/, '');

  if (window.location.protocol === 'https:' && prefix.startsWith('http://')) {
    prefix = `https://${prefix.slice(7)}`;
  }

  return prefix;
};

const BACKEND_API_PREFIX = normalizeBackendPrefix(process.env.BK_BACKEND_API_PREFIX);

export default {
  namespaced: true,
  state: {
  },
  mutations: {
  },
  actions: {
    getTableData(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      return http.get(`/api/table?&${queryString.stringify(params)}`, params, config);
    },
    getBizData(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      return http.get(BACKEND_API_PREFIX + '/biz-list', params, config);
    },
    getSetData(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      const url = `${BACKEND_API_PREFIX}/set-list?${queryString.stringify(params)}`;
      return http.get(url, {}, config);
    },
    getModuleData(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      const url = `${BACKEND_API_PREFIX}/module-list?${queryString.stringify(params)}`;
      return http.get(url, {}, config);
    },
    getHostsData(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      const url = `${BACKEND_API_PREFIX}/host-list?${queryString.stringify(params)}`;
      return http.get(url, {}, config);
    },
    getHostDetail(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      const url = `${BACKEND_API_PREFIX}/host-detail?${queryString.stringify(params)}`;
      return http.get(url, {}, config);
    },
    searchFile(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      const url = `${BACKEND_API_PREFIX}/search-file?${queryString.stringify(params)}`;
      return http.get(url, {}, config);
    },
    backupFile(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      const url = `${BACKEND_API_PREFIX}/backup-file?${queryString.stringify(params)}`;
      return http.get(url, {}, config);
    },
    getBackupRecord(context, params, config = {}) {
      // eslint-disable-next-line no-undef
      return http.get(`${BACKEND_API_PREFIX}/backup-record`, params, config);
    },
  },
};
