/* ===== Query helpers — generic table search/sort/paginate + jobs domain filters/metrics =====
   Generic helpers back the DataTable; jobs helpers port React src/data/query.ts. */
(function (global) {
  // ---- Generic table helpers (search / sort / paginate) ----
  function getValue(row, key) {
    return key.split('.').reduce((o, k) => (o == null ? o : o[k]), row);
  }
  function searchRows(list, query, keys) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return list;
    return list.filter((row) =>
      keys.some((k) => {
        const v = getValue(row, k);
        return v != null && String(v).toLowerCase().includes(q);
      })
    );
  }
  function sortRows(list, key, dir) {
    if (!key) return list;
    const out = [...list];
    out.sort((a, b) => {
      const av = getValue(a, key);
      const bv = getValue(b, key);
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === 'number' && typeof bv === 'number') return dir === 'desc' ? bv - av : av - bv;
      const cmp = String(av).localeCompare(String(bv));
      return dir === 'desc' ? -cmp : cmp;
    });
    return out;
  }
  function paginate(list, page, perPage) {
    const start = (page - 1) * perPage;
    return list.slice(start, start + perPage);
  }
  function pageCount(total, perPage) {
    return Math.max(1, Math.ceil(total / perPage));
  }

  // ---- Lookups ----
  function companyById(companies, id) {
    return companies.find((c) => c.id === id);
  }
  function companyName(companies, id) {
    const c = companies.find((x) => x.id === id);
    return c ? c.name : '—';
  }
  function jobTitle(jobs, id) {
    const j = jobs.find((x) => x.id === id);
    return j ? j.title : '—';
  }
  function jobById(jobs, id) {
    return jobs.find((j) => j.id === id);
  }

  // ---- Jobs: public search + filters ----
  function filterJobs(list, f) {
    f = f || {};
    let out = list;
    if (f.openOnly) out = out.filter((j) => j.status === 'aberta');
    if (f.query) {
      const q = f.query.trim().toLowerCase();
      out = out.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q)
      );
    }
    if (f.location) {
      const l = f.location.trim().toLowerCase();
      out = out.filter((j) => j.location.toLowerCase().includes(l));
    }
    if (f.area) out = out.filter((j) => j.area === f.area);
    if (f.level) out = out.filter((j) => j.level === f.level);
    if (f.regime) out = out.filter((j) => j.regime === f.regime);
    if (f.mode) out = out.filter((j) => j.mode === f.mode);
    if (f.status) out = out.filter((j) => j.status === f.status);
    if (f.companyId) out = out.filter((j) => j.companyId === Number(f.companyId));
    return out;
  }
  function jobsByCompany(jobs, companyId) {
    return jobs.filter((j) => j.companyId === companyId);
  }
  function openJobsCount(jobs, companyId) {
    return jobs.filter((j) => j.status === 'aberta' && (companyId == null || j.companyId === companyId)).length;
  }
  function jobAreas(jobs) {
    const map = new Map();
    for (const j of jobs) map.set(j.area, (map.get(j.area) || 0) + 1);
    return [...map.entries()].map(([area, count]) => ({ area, count })).sort((a, b) => b.count - a.count);
  }

  // ---- Candidates / ATS ----
  function candidateCount(candidates, jobId) {
    return candidates.filter((c) => c.jobId === jobId).length;
  }
  function candidatesByStage(list, jobId) {
    const out = {};
    for (const s of Data.STAGES) out[s.id] = [];
    for (const c of list) {
      if (jobId && c.jobId !== Number(jobId)) continue;
      (out[c.stage] = out[c.stage] || []).push(c);
    }
    return out;
  }
  function filterCandidates(list, f) {
    f = f || {};
    let out = list;
    if (f.query) {
      const q = f.query.trim().toLowerCase();
      out = out.filter(
        (c) => c.name.toLowerCase().includes(q) || c.headline.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
      );
    }
    if (f.jobId) out = out.filter((c) => c.jobId === Number(f.jobId));
    if (f.stage) out = out.filter((c) => c.stage === f.stage);
    if (f.skill) out = out.filter((c) => c.skills.some((s) => s.toLowerCase() === String(f.skill).toLowerCase()));
    return out;
  }
  function allSkills(candidates) {
    const set = new Set();
    for (const c of candidates) for (const s of c.skills) set.add(s);
    return [...set].sort((a, b) => a.localeCompare(b));
  }

  // ---- Dashboard metrics ----
  function computeMetrics(jobs, candidates) {
    return {
      openJobs: jobs.filter((j) => j.status === 'aberta').length,
      candidates: candidates.length,
      hires: candidates.filter((c) => c.stage === 'contratado').length,
      avgTimeToHire: Data.AVG_TIME_TO_HIRE,
    };
  }
  function funnel(candidates) {
    return Data.FUNNEL_STAGES.map((s) => ({
      stage: s.id,
      nameKey: s.nameKey,
      count: candidates.filter((c) => c.stage === s.id).length,
    }));
  }
  function candidatesByJob(jobs, candidates, limit) {
    limit = limit || 6;
    return jobs
      .map((j) => ({ job: j, count: candidateCount(candidates, j.id) }))
      .filter((r) => r.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }
  function applicationsSeries() {
    return {
      categories: Data.DASHBOARD_SERIES.categories,
      applications: Data.DASHBOARD_SERIES.applications,
      hires: Data.DASHBOARD_SERIES.hires,
    };
  }
  function candidatesByArea(jobs, candidates) {
    const map = new Map();
    for (const c of candidates) {
      const job = jobs.find((j) => j.id === c.jobId);
      if (!job) continue;
      map.set(job.area, (map.get(job.area) || 0) + 1);
    }
    return [...map.entries()].map(([area, count]) => ({ area, count })).sort((a, b) => b.count - a.count);
  }
  function candidatesToAdvance(candidates, limit) {
    limit = limit || 5;
    const active = ['triagem', 'entrevista', 'teste', 'proposta'];
    return candidates
      .filter((c) => active.includes(c.stage))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }
  function recentJobs(jobs, limit) {
    limit = limit || 5;
    return [...jobs].sort((a, b) => b.postedAt.localeCompare(a.postedAt)).slice(0, limit);
  }

  global.Query = {
    searchRows,
    sortRows,
    paginate,
    pageCount,
    companyById,
    companyName,
    jobTitle,
    jobById,
    filterJobs,
    jobsByCompany,
    openJobsCount,
    jobAreas,
    candidateCount,
    candidatesByStage,
    filterCandidates,
    allSkills,
    computeMetrics,
    funnel,
    candidatesByJob,
    applicationsSeries,
    candidatesByArea,
    candidatesToAdvance,
    recentJobs,
  };
})(window);
