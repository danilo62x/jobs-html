/* ===== Jobs stores — mirror the React zustand stores. =====
   Jobs   (key "jb-jobs"):   jobs / companies / candidates / applications / jobFilter
                             + createJob/updateJob/publish/pause/close/removeJob,
                             createCompany/updateCompany, addCandidate/moveStage/applyToJob.
   Search (key "jb-search"): public board query + filters.
   Apply  (key "jb-apply"):  in-progress application draft per job slug.
   Each store exposes get()/subscribe(cb) so pages can re-render after a mutation. */
(function (global) {
  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }
  const today = () => new Date().toISOString().slice(0, 10);
  const slugify = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  // ========================================================================
  // Jobs store (jobs / companies / candidates / applications + ATS)
  // ========================================================================
  const Jobs = (function () {
    const STORAGE_KEY = 'jb-jobs';
    const _OFF = ['1497366216548-37526070297c','1497366811353-6870744d04b2','1542744173-8e7e53415bb0','1568992687947-868a62a9f521','1521737711867-e3b97375f902','1504384308090-c894fdcc538d','1560264280-88b68371db39','1486312338219-ce68d2c6f44d','1521791136064-7986c2920216','1560472354-b33ff0c44a43','1516321318423-f06f85e504b3','1600880292203-757bb62b4baf'];
    const _PEO = ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2'];
    const _jh = (s) => { s = String(s); var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
    const av = (id) => `https://images.unsplash.com/photo-${_PEO[_jh('jbcand-' + id) % _PEO.length]}?w=120&h=120&fit=crop&q=70&auto=format`;
    const colLogo = (id) => `https://images.unsplash.com/photo-${_OFF[_jh('jbco-' + id) % _OFF.length]}?w=120&h=120&fit=crop&q=70&auto=format`;
    let seq = 9000;
    const nextId = () => ++seq;

    let state = {
      jobs: clone(Data.JOBS),
      companies: clone(Data.COMPANIES),
      candidates: clone(Data.CANDIDATES),
      applications: clone(Data.APPLICATIONS),
      jobFilter: '',
    };
    const listeners = new Set();

    function load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          state = {
            jobs: p.jobs || state.jobs,
            companies: p.companies || state.companies,
            candidates: p.candidates || state.candidates,
            applications: p.applications || state.applications,
            jobFilter: p.jobFilter != null ? p.jobFilter : '',
          };
          const maxId = Math.max(
            0,
            ...state.candidates.map((c) => c.id),
            ...state.jobs.map((j) => j.id),
            ...state.applications.map((a) => a.id)
          );
          if (maxId >= seq) seq = maxId + 1;
        }
      } catch (_) {}
    }
    function persist() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            jobs: state.jobs,
            companies: state.companies,
            candidates: state.candidates,
            applications: state.applications,
            jobFilter: state.jobFilter,
          })
        );
      } catch (_) {}
    }
    function emit() {
      persist();
      listeners.forEach((cb) => cb(state));
    }
    load();

    return {
      get: () => state,
      subscribe(cb) { listeners.add(cb); return () => listeners.delete(cb); },

      // --- Jobs lifecycle ---
      createJob(j) {
        const id = nextId();
        const job = { ...j, id, slug: `${slugify(j.title)}-${id}`, postedAt: today() };
        state.jobs = [job, ...state.jobs];
        emit();
        return job;
      },
      updateJob(id, patch) {
        state.jobs = state.jobs.map((j) => (j.id === id ? { ...j, ...patch } : j));
        emit();
      },
      publishJob(id) { this.updateJob(id, { status: 'aberta' }); },
      pauseJob(id) { this.updateJob(id, { status: 'pausada' }); },
      closeJob(id) { this.updateJob(id, { status: 'encerrada' }); },
      removeJob(id) {
        state.jobs = state.jobs.filter((j) => j.id !== id);
        emit();
      },

      // --- Companies ---
      createCompany(c) {
        const id = nextId();
        const company = { ...c, id, logo: colLogo(id) };
        state.companies = [company, ...state.companies];
        emit();
        return company;
      },
      updateCompany(id, patch) {
        state.companies = state.companies.map((c) => (c.id === id ? { ...c, ...patch } : c));
        emit();
      },
      removeCompany(id) {
        state.companies = state.companies.filter((c) => c.id !== id);
        emit();
      },

      // --- Candidates / ATS ---
      addCandidate(c) {
        const id = nextId();
        const candidate = { ...c, id, avatar: av(id), appliedAt: today() };
        state.candidates = [candidate, ...state.candidates];
        emit();
        return candidate;
      },
      updateCandidate(id, patch) {
        state.candidates = state.candidates.map((c) => (c.id === id ? { ...c, ...patch } : c));
        emit();
      },
      removeCandidate(id) {
        state.candidates = state.candidates.filter((c) => c.id !== id);
        emit();
      },
      moveStage(id, stage) {
        state.candidates = state.candidates.map((c) => (c.id === id ? { ...c, stage } : c));
        state.applications = state.applications.map((a) => (a.candidateId === id ? { ...a, stage } : a));
        emit();
      },

      // --- Public apply: create candidate + application ---
      applyToJob(jobId, data) {
        const id = nextId();
        const candidate = {
          name: data.name,
          headline: data.name,
          email: data.email,
          phone: data.phone || '',
          location: '—',
          jobId,
          stage: 'inscrito',
          score: 0,
          skills: data.skills || [],
          resume: data.resume || '—',
          source: 'Site de carreiras',
          id,
          avatar: av(id),
          appliedAt: today(),
        };
        state.candidates = [candidate, ...state.candidates];
        const application = {
          id: nextId(),
          candidateId: candidate.id,
          jobId,
          stage: 'inscrito',
          appliedAt: candidate.appliedAt,
        };
        state.applications = [application, ...state.applications];
        emit();
        return candidate;
      },

      setJobFilter(jobId) {
        state.jobFilter = jobId;
        emit();
      },
    };
  })();

  // ========================================================================
  // Search store (public job-board filters)  key: jb-search
  // ========================================================================
  const Search = (function () {
    const STORAGE_KEY = 'jb-search';
    const EMPTY = { query: '', location: '', area: '', level: '', regime: '', mode: '', companyId: '' };
    let state = { ...EMPTY };
    const listeners = new Set();

    function load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) state = { ...EMPTY, ...JSON.parse(raw) };
      } catch (_) {}
    }
    function persist() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }
    function emit() {
      persist();
      listeners.forEach((cb) => cb(state));
    }
    load();

    return {
      get: () => state,
      subscribe(cb) { listeners.add(cb); return () => listeners.delete(cb); },
      setFilter(key, value) { state = { ...state, [key]: value }; emit(); },
      setMany(patch) { state = { ...state, ...patch }; emit(); },
      reset() { state = { ...EMPTY }; emit(); },
    };
  })();

  // ========================================================================
  // Apply draft store  key: jb-apply
  // ========================================================================
  const Apply = (function () {
    const STORAGE_KEY = 'jb-apply';
    const EMPTY = { name: '', email: '', phone: '', linkedin: '', message: '' };
    let state = { jobSlug: null, draft: { ...EMPTY } };
    const listeners = new Set();

    function load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          state = { jobSlug: p.jobSlug || null, draft: { ...EMPTY, ...(p.draft || {}) } };
        }
      } catch (_) {}
    }
    function persist() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }
    function emit() {
      persist();
      listeners.forEach((cb) => cb(state));
    }
    load();

    return {
      get: () => state,
      subscribe(cb) { listeners.add(cb); return () => listeners.delete(cb); },
      getDraft(slug) {
        return state.jobSlug === slug ? state.draft : { ...EMPTY };
      },
      setDraft(slug, patch) {
        const base = state.jobSlug === slug ? state.draft : EMPTY;
        state = { jobSlug: slug, draft: { ...base, ...patch } };
        emit();
      },
      clearDraft() {
        state = { jobSlug: null, draft: { ...EMPTY } };
        emit();
      },
    };
  })();

  global.Jobs = Jobs;
  global.Search = Search;
  global.Apply = Apply;
})(window);
