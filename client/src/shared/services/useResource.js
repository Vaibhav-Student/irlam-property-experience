import { useEffect, useState } from 'react';
import api, { apiErrorMessage } from './api';

export default function useResource(path) {
  const [result,setResult] = useState({});
  const [version,retry] = useState(0);
  const key = path + ':' + version;
  useEffect(() => {
    const controller = new AbortController();
    api.get(path, { signal: controller.signal }).then(({ data }) => {
      if (!controller.signal.aborted) setResult({ key, data: data.data, pagination: data.pagination, similar: data.similar });
    }).catch(err => {
      if (!controller.signal.aborted) setResult({ key, error: apiErrorMessage(err, 'Could not load data.') });
    });
    return () => controller.abort();
  }, [path,key]);
  return { ...(key === result.key ? result : {}), reload: () => retry(n => n+1) };
}
