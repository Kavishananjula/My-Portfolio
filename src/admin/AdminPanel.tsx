import { useEffect, useState } from 'react';
import type { MobileAppSlide, MyProjectRecord, PortfolioData, ProjectCategory } from '../types/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { savePortfolio, savePortfolioLocal, uploadPortfolioImage } from '../lib/portfolioApi';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';

type Tab = 'hero' | 'myProjects' | 'latest';

const CATEGORY_OPTIONS: { value: ProjectCategory; label: string }[] = [
  { value: 'web', label: 'Web Development' },
  { value: 'mobile', label: 'Mobile App Development' },
  { value: 'wordpress', label: 'WordPress Development' },
  { value: 'software', label: 'Software Development' },
];

function ImageField({
  label,
  value,
  password,
  onChange,
}: {
  label: string;
  value: string;
  password: string;
  onChange: (url: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-slate-700">{label}</label>
      <ImageUploadRow value={value} onChange={onChange} password={password} />
    </div>
  );
}

function ImageUploadRow({
  value,
  onChange,
  password,
}: {
  value: string;
  onChange: (url: string) => void;
  password: string;
}) {
  const [uploading, setUploading] = useState(false);
  const onFile = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPortfolioImage(password, file);
      onChange(url);
    } catch {
      const reader = new FileReader();
      reader.onload = () => onChange(String(reader.result));
      reader.readAsDataURL(file);
    } finally {
      setUploading(false);
    }
  };
  return (
    <div className="flex flex-col sm:flex-row gap-2 items-start">
      <input
        className="flex-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Image URL or upload"
      />
      <label className="inline-flex items-center px-3 py-2 rounded-lg bg-[#059669] text-white text-xs font-bold cursor-pointer">
        {uploading ? 'Uploading…' : 'Upload'}
        <input type="file" accept="image/*" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
      </label>
      {value ? <img src={value} alt="" className="w-16 h-16 rounded-lg object-cover border" /> : null}
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-700">{label}</label>
      <textarea
        rows={rows}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-700">{label}</label>
      <input
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function newProject(): MyProjectRecord {
  return {
    id: `project-${Date.now()}`,
    category: 'web',
    badgeLabel: 'PROJECT',
    title: 'New Project',
    subtitle: 'Subtitle',
    desc: 'Description',
    features: ['Feature 1'],
    techs: [{ name: 'Tech', dotColor: 'bg-slate-500', pillBg: 'bg-slate-100 border-slate-200/70' }],
    heroHeadline: 'Headline',
    heroSubheadline: 'SUBTITLE',
    miniAccentTitle: 'Highlight',
    bannerImg: '',
    scenicImg: '',
    liveUrl: '#contact',
    codeUrl: 'https://github.com',
  };
}

export default function AdminPanel() {
  const { data, setData, refresh } = usePortfolio();
  const [draft, setDraft] = useState<PortfolioData>(data);

  useEffect(() => {
    setDraft(data);
  }, [data]);
  const [tab, setTab] = useState<Tab>('hero');
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(draft.myProjects[0]?.id ?? '');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ProjectCategory>('all');
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  const filteredProjects =
    categoryFilter === 'all'
      ? draft.myProjects
      : draft.myProjects.filter((p) => p.category === categoryFilter);

  useEffect(() => {
    if (filteredProjects.length === 0) {
      setSelectedProjectId('');
      return;
    }
    if (!filteredProjects.some((p) => p.id === selectedProjectId)) {
      setSelectedProjectId(filteredProjects[0].id);
    }
  }, [categoryFilter, draft.myProjects, filteredProjects, selectedProjectId]);

  const selectedProject =
    filteredProjects.find((p) => p.id === selectedProjectId) ?? filteredProjects[0];

  const tryLogin = () => {
    if (password.trim()) {
      setAuthed(true);
      setDraft(data);
    }
  };

  const save = async () => {
    setSaving(true);
    setStatus('');
    try {
      await savePortfolio(password, draft);
      setData(draft);
      await refresh();
      setStatus('Saved to server successfully.');
    } catch {
      savePortfolioLocal(draft);
      setData(draft);
      setStatus('Saved locally (start XAMPP Apache for server save + uploads).');
    } finally {
      setSaving(false);
    }
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <AdminLoginCard password={password} setPassword={setPassword} onLogin={tryLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-[#0a1938]">
      <header className="bg-[#02161e] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-black text-xl">Portfolio Admin</h1>
          <p className="text-xs text-white/70">Hero · My Projects mockups · Latest Projects</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="#home" className="px-3 py-2 rounded-lg bg-white/10 text-sm font-semibold">
            View Site
          </a>
          <button
            type="button"
            onClick={() => setDraft(structuredClone(DEFAULT_PORTFOLIO))}
            className="px-3 py-2 rounded-lg bg-white/10 text-sm font-semibold"
          >
            Reset Defaults
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void save()}
            className="px-4 py-2 rounded-lg bg-[#00f078] text-[#02161e] text-sm font-bold"
          >
            {saving ? 'Saving…' : 'Save All'}
          </button>
        </div>
      </header>

      {status ? <div className="mx-5 mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2 text-sm">{status}</div> : null}

      <AdminTabs tab={tab} setTab={setTab} />

      <main className="max-w-6xl mx-auto p-5 space-y-4">
        {tab === 'hero' && (
          <section className="bg-white rounded-2xl border p-5 space-y-4">
            <h2 className="font-bold text-lg">1 · Hero Section — Profile</h2>
            <TextInput
              label="Name"
              value={draft.hero.name}
              onChange={(name) => setDraft({ ...draft, hero: { ...draft.hero, name } })}
            />
            <TextInput
              label="Roles (comma separated)"
              value={draft.hero.roles.join(', ')}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  hero: { ...draft.hero, roles: v.split(',').map((s) => s.trim()).filter(Boolean) },
                })
              }
            />
            <ImageField
              label="Profile Image"
              value={draft.hero.photoUrl}
              password={password}
              onChange={(photoUrl) => setDraft({ ...draft, hero: { ...draft.hero, photoUrl } })}
            />
          </section>
        )}

        {tab === 'myProjects' && (
          <section className="grid lg:grid-cols-[280px_1fr] gap-4">
            <aside className="bg-white rounded-2xl border p-3 space-y-3 h-fit">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-bold">2 · My Projects</h2>
                <button
                  type="button"
                  className="text-xs font-bold text-[#059669]"
                  onClick={() => {
                    const p = newProject();
                    if (categoryFilter !== 'all') p.category = categoryFilter;
                    setDraft({ ...draft, myProjects: [...draft.myProjects, p] });
                    setSelectedProjectId(p.id);
                  }}
                >
                  + Add
                </button>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">Filter by category</label>
                <select
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'all' | ProjectCategory)}
                >
                  <option value="all">All categories</option>
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                {filteredProjects.length === 0 ? (
                  <p className="text-xs text-slate-500 px-1 py-3">
                    No projects in this category yet. Click + Add or choose All categories.
                  </p>
                ) : (
                  filteredProjects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedProjectId(p.id)}
                      className={`w-full text-left rounded-lg px-3 py-2 text-sm border ${
                        p.id === selectedProject?.id ? 'border-[#059669] bg-emerald-50' : 'border-slate-200'
                      }`}
                    >
                      <div className="font-semibold truncate">{p.shortTitle ?? p.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {CATEGORY_OPTIONS.find((c) => c.value === p.category)?.label ?? p.category}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </aside>

            {selectedProject ? (
              <div className="bg-white rounded-2xl border p-5 space-y-4">
                <ButtonRow
                  onDelete={() => {
                    const next = draft.myProjects.filter((p) => p.id !== selectedProject.id);
                    setDraft({ ...draft, myProjects: next });
                    const stillVisible =
                      categoryFilter === 'all'
                        ? next
                        : next.filter((p) => p.category === categoryFilter);
                    setSelectedProjectId(stillVisible[0]?.id ?? '');
                  }}
                />
                <TextInput label="Title" value={selectedProject.title} onChange={(title) => updateProject(draft, setDraft, selectedProject.id, { title })} />
                <TextInput label="Short title" value={selectedProject.shortTitle ?? ''} onChange={(shortTitle) => updateProject(draft, setDraft, selectedProject.id, { shortTitle })} />
                <TextInput label="Badge label" value={selectedProject.badgeLabel} onChange={(badgeLabel) => updateProject(draft, setDraft, selectedProject.id, { badgeLabel })} />
                <div>
                  <label className="text-xs font-bold text-slate-700">Assign category</label>
                  <select
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    value={selectedProject.category}
                    onChange={(e) => {
                      const nextCategory = e.target.value as ProjectCategory;
                      updateProject(draft, setDraft, selectedProject.id, { category: nextCategory });
                      if (categoryFilter !== 'all' && categoryFilter !== nextCategory) {
                        setCategoryFilter(nextCategory);
                      }
                    }}
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <TextArea label="Description" value={selectedProject.desc} onChange={(desc) => updateProject(draft, setDraft, selectedProject.id, { desc })} />
                <TextArea label="Description 2" value={selectedProject.desc2 ?? ''} onChange={(desc2) => updateProject(draft, setDraft, selectedProject.id, { desc2 })} />
                <TextInput label="Live URL" value={selectedProject.liveUrl} onChange={(liveUrl) => updateProject(draft, setDraft, selectedProject.id, { liveUrl })} />
                <TextInput label="Framework (web)" value={selectedProject.framework ?? ''} onChange={(framework) => updateProject(draft, setDraft, selectedProject.id, { framework })} />
                <TextArea
                  label="Features (one per line)"
                  value={selectedProject.features.join('\n')}
                  onChange={(v) => updateProject(draft, setDraft, selectedProject.id, { features: v.split('\n').map((s) => s.trim()).filter(Boolean) })}
                />
                <div className="grid sm:grid-cols-2 gap-3">
                  <ImageField label="Desktop mockup image" value={selectedProject.liveDesktopImg ?? ''} password={password} onChange={(liveDesktopImg) => updateProject(draft, setDraft, selectedProject.id, { liveDesktopImg })} />
                  <ImageField label="Tall / scroll mockup image" value={selectedProject.liveTallImg ?? ''} password={password} onChange={(liveTallImg) => updateProject(draft, setDraft, selectedProject.id, { liveTallImg })} />
                  <ImageField label="Mobile mockup image" value={selectedProject.liveMobileImg ?? ''} password={password} onChange={(liveMobileImg) => updateProject(draft, setDraft, selectedProject.id, { liveMobileImg })} />
                  <ImageField label="Banner image" value={selectedProject.bannerImg} password={password} onChange={(bannerImg) => updateProject(draft, setDraft, selectedProject.id, { bannerImg })} />
                  <ImageField label="Scenic image" value={selectedProject.scenicImg} password={password} onChange={(scenicImg) => updateProject(draft, setDraft, selectedProject.id, { scenicImg })} />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed p-10 text-center text-sm text-slate-500">
                No project selected for this category.
              </div>
            )}
          </section>
        )}

        {tab === 'latest' && (
          <section className="bg-white rounded-2xl border p-5 space-y-5">
            <h2 className="font-bold text-lg">3 · Latest Projects Section</h2>
            <TextArea
              label="Section subtitle"
              value={draft.latestProjects.sectionSubtitle}
              onChange={(sectionSubtitle) =>
                setDraft({ ...draft, latestProjects: { ...draft.latestProjects, sectionSubtitle } })
              }
            />
            <div className="border-t pt-4 space-y-3">
              <h3 className="font-bold">Featured laptop mockup project</h3>
              <TextInput
                label="Badge"
                value={draft.latestProjects.featured.badgeLabel}
                onChange={(badgeLabel) =>
                  setDraft({
                    ...draft,
                    latestProjects: {
                      ...draft.latestProjects,
                      featured: { ...draft.latestProjects.featured, badgeLabel },
                    },
                  })
                }
              />
              <TextInput
                label="Title"
                value={draft.latestProjects.featured.title}
                onChange={(title) =>
                  setDraft({
                    ...draft,
                    latestProjects: {
                      ...draft.latestProjects,
                      featured: { ...draft.latestProjects.featured, title },
                    },
                  })
                }
              />
              <TextArea
                label="Paragraph 1"
                value={draft.latestProjects.featured.description1}
                onChange={(description1) =>
                  setDraft({
                    ...draft,
                    latestProjects: {
                      ...draft.latestProjects,
                      featured: { ...draft.latestProjects.featured, description1 },
                    },
                  })
                }
              />
              <TextArea
                label="Paragraph 2"
                value={draft.latestProjects.featured.description2}
                onChange={(description2) =>
                  setDraft({
                    ...draft,
                    latestProjects: {
                      ...draft.latestProjects,
                      featured: { ...draft.latestProjects.featured, description2 },
                    },
                  })
                }
              />
              <TextInput
                label="Live URL"
                value={draft.latestProjects.featured.liveUrl}
                onChange={(liveUrl) =>
                  setDraft({
                    ...draft,
                    latestProjects: {
                      ...draft.latestProjects,
                      featured: { ...draft.latestProjects.featured, liveUrl },
                    },
                  })
                }
              />
              <ImageField
                label="Laptop screen preview image"
                value={draft.latestProjects.featured.laptopPreviewImage}
                password={password}
                onChange={(laptopPreviewImage) =>
                  setDraft({
                    ...draft,
                    latestProjects: {
                      ...draft.latestProjects,
                      featured: { ...draft.latestProjects.featured, laptopPreviewImage },
                    },
                  })
                }
              />
              <TextArea
                label="Feature pills (one per line)"
                value={draft.latestProjects.featured.featurePills.join('\n')}
                onChange={(v) =>
                  setDraft({
                    ...draft,
                    latestProjects: {
                      ...draft.latestProjects,
                      featured: {
                        ...draft.latestProjects.featured,
                        featurePills: v.split('\n').map((s) => s.trim()).filter(Boolean),
                      },
                    },
                  })
                }
              />
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold">Mobile App Projects (slider)</h3>
                <button
                  type="button"
                  className="text-xs font-bold text-[#059669]"
                  onClick={() => {
                    const slide: MobileAppSlide = {
                      id: `slide-${Date.now()}`,
                      title: 'New Mobile App',
                      subtitle: 'App subtitle',
                      description: '',
                      techLabels: ['React Native'],
                      link: '#contact',
                      iconKey: 'smartphone',
                      iconColor: '#059669',
                      screen1: '',
                      screen2: '',
                      screen3: '',
                    };
                    setDraft({
                      ...draft,
                      latestProjects: {
                        ...draft.latestProjects,
                        showcase: {
                          ...draft.latestProjects.showcase,
                          mobileSlides: [...(draft.latestProjects.showcase.mobileSlides ?? []), slide],
                        },
                      },
                    });
                  }}
                >
                  + Add project slide
                </button>
              </div>
              <p className="text-xs text-slate-500">
                Each project shows 3 full phone screens. Site slides between Project 1 → 2 → 3.
              </p>
              {(draft.latestProjects.showcase.mobileSlides ?? []).map((slide, idx) => (
                <div key={slide.id} className="rounded-xl border p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#059669]">Project {idx + 1}</span>
                    <button
                      type="button"
                      className="text-xs font-bold text-red-600"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          latestProjects: {
                            ...draft.latestProjects,
                            showcase: {
                              ...draft.latestProjects.showcase,
                              mobileSlides: draft.latestProjects.showcase.mobileSlides.filter(
                                (s) => s.id !== slide.id
                              ),
                            },
                          },
                        })
                      }
                    >
                      Delete
                    </button>
                  </div>
                  <TextInput
                    label="Title"
                    value={slide.title}
                    onChange={(title) => updateSlide(draft, setDraft, slide.id, { title })}
                  />
                  <TextInput
                    label="Subtitle"
                    value={slide.subtitle}
                    onChange={(subtitle) => updateSlide(draft, setDraft, slide.id, { subtitle })}
                  />
                  <TextArea
                    label="Description"
                    value={slide.description}
                    onChange={(description) => updateSlide(draft, setDraft, slide.id, { description })}
                  />
                  <TextInput
                    label="Tech labels (comma separated)"
                    value={slide.techLabels.join(', ')}
                    onChange={(v) =>
                      updateSlide(draft, setDraft, slide.id, {
                        techLabels: v.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                  />
                  <ImageField
                    label="Screen 1 (left phone — full screen)"
                    value={slide.screen1}
                    password={password}
                    onChange={(screen1) => updateSlide(draft, setDraft, slide.id, { screen1 })}
                  />
                  <ImageField
                    label="Screen 2 (center phone — full screen)"
                    value={slide.screen2}
                    password={password}
                    onChange={(screen2) => updateSlide(draft, setDraft, slide.id, { screen2 })}
                  />
                  <ImageField
                    label="Screen 3 (right phone — full screen)"
                    value={slide.screen3}
                    password={password}
                    onChange={(screen3) => updateSlide(draft, setDraft, slide.id, { screen3 })}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function updateProject(
  draft: PortfolioData,
  setDraft: (d: PortfolioData) => void,
  id: string,
  patch: Partial<MyProjectRecord>
) {
  setDraft({
    ...draft,
    myProjects: draft.myProjects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
  });
}

function updateSlide(
  draft: PortfolioData,
  setDraft: (d: PortfolioData) => void,
  id: string,
  patch: Partial<MobileAppSlide>
) {
  setDraft({
    ...draft,
    latestProjects: {
      ...draft.latestProjects,
      showcase: {
        ...draft.latestProjects.showcase,
        mobileSlides: draft.latestProjects.showcase.mobileSlides.map((p) =>
          p.id === id ? { ...p, ...patch } : p
        ),
      },
    },
  });
}

function ButtonRow({ onDelete }: { onDelete: () => void }) {
  return (
    <div className="flex justify-end">
      <button type="button" onClick={onDelete} className="text-xs font-bold text-red-600">
        Delete project
      </button>
    </div>
  );
}

function AdminLoginCard({
  password,
  setPassword,
  onLogin,
}: {
  password: string;
  setPassword: (v: string) => void;
  onLogin: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl border p-6 w-full max-w-sm space-y-4 shadow-lg">
      <h1 className="font-display font-black text-2xl text-center">Admin Login</h1>
      <p className="text-xs text-slate-500 text-center">Default password: admin123 (change in api/config.php)</p>
      <input
        type="password"
        className="w-full rounded-lg border px-3 py-2"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="button" onClick={onLogin} className="w-full rounded-lg bg-[#059669] text-white font-bold py-2.5">
        Enter Admin
      </button>
    </div>
  );
}

function AdminTabs({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  const items: { id: Tab; label: string }[] = [
    { id: 'hero', label: 'Hero' },
    { id: 'myProjects', label: 'My Projects' },
    { id: 'latest', label: 'Latest Projects' },
  ];
  return (
    <div className="px-5 pt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setTab(item.id)}
          className={`px-4 py-2 rounded-full text-sm font-bold border ${
            tab === item.id ? 'bg-[#059669] text-white border-[#059669]' : 'bg-white border-slate-300'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}