import { useCallback, useEffect, useState } from "react";
import * as api from "../api/member";

export function useMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    try {
      setMembers(await api.listMembers());
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const run = async (action) => {
    try {
      await action();
      await reload();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  return {
    members,
    loading,
    error,
    add: (data) => run(() => api.createMember(data)),
    update: (id, data) => run(() => api.updateMember(id, data)),
    renew: (id) => run(() => api.renewMember(id)),
    remove: (id) => run(() => api.deleteMember(id)),
    purgeInactive: () => run(() => api.removeInactive()),
  };
}