import React, { useMemo, useState } from 'react';
import { ExternalLink, Info, ImagePlus, X, ChevronDown, Check } from 'lucide-react';

const academyTabs = [
  {
    id: 'tab_1', title: 'Plan to Succeed', paragraphs: [
      'Congratulations, You are in the best place to learn the technologies for JOB. Please strictly follow the plan for the first 45 days to see the unbelievable results.',
      'You must UNLEARN to LEARN new things every day as technologies are changing faster than ever and Because the old rules will no longer apply...and so your old knowledge is. It\'s time for us to think beyond.',
      'It\'s not just learning technologies, Also You learn how to use your knowledge and experience to get a job in less than 100 days.'
    ]
  },
  {
    id: 'tab_2', title: 'UnLearning', paragraphs: [
      'Unlearning is the process of realizing that something which we learned earlier is incorrect, ineffective, or obsolete, admitting it and deciding to erase such bad conditioning and misconceptions from our mind for good. It is the process of exploring what we have stored in our system and deleting all the unnecessary data. It is the process of saying bye to an old, obsolete, and outdated paradigm and embracing a new paradigm and willingly undergoing a paradigm shift.',
      'Unfortunately, we are controlled by myths which do not allow us to open our eyes to reality.'
    ]
  },
  {
    id: 'tab_3', title: 'Ways of Unlearning', paragraphs: [
      'The first step towards becoming an “unlearned” is not just to have a thirst for knowledge but to question our knowledge. Discussing our knowledge with those who are competent in a particular field, being challenged constantly, and being ready to be proved wrong will help us understand whether what we have learned is still relevant or obsolete. It is also important to question one’s belief system and check whether we are treating myths as scientific facts.',
      'The next important step is to take steps to develop creative and critical thinking.'
    ]
  }
];

function TabsPage() {
  const [active, setActive] = useState('tab_1');
  const selected = academyTabs.find(tab => tab.id === active);
  return <section className="demo-page"><PageHeading title="Tabs" />
    <div className="demo-card tabs-card">
      <div className="tab-row" role="tablist">{academyTabs.map(tab => <button key={tab.id} role="tab" aria-selected={active === tab.id} className={`tab ${active === tab.id ? 'active-tab' : ''}`} onClick={() => setActive(tab.id)}>{tab.title}</button>)}</div>
      <div className="academy-tab-content">{selected.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
    </div>
  </section>;
}

function PageHeading({ title, description }) {
  return <div className="page-heading"><span>More</span><h1>{title}</h1>{description && <p>{description}</p>}</div>;
}

function MenuPage() {
  const [mode, setMode] = useState('Single Menu');
  const [open, setOpen] = useState('Learning');
  const [chosen, setChosen] = useState('');
  const groups = [
    { name: 'Learning', children: ['Java', 'Selenium', 'API Testing'] },
    { name: 'Practice', children: ['Assignments', 'Projects', 'Interview Questions'] },
    { name: 'Resources', children: ['Documentation', 'Videos', 'Downloads'] }
  ];
  return <section className="demo-page"><PageHeading title="Menu" description="Explore single-level menus and nested menu options." />
    <div className="demo-card"><div className="demo-tabs"><button className={mode === 'Single Menu' ? 'selected' : ''} onClick={() => setMode('Single Menu')}>Single Menu</button><button className={mode === 'Multi Menu' ? 'selected' : ''} onClick={() => setMode('Multi Menu')}>Multi Menu</button></div>
      {mode === 'Single Menu' ? <div className="menu-demo-row">{['Home', 'About', 'Courses', 'Contact'].map(x => <button key={x} className={chosen === x ? 'chosen' : ''} onClick={() => setChosen(x)}>{x}</button>)}</div> : <div className="nested-menu">{groups.map(group => <div className="nested-group" key={group.name}><button className="nested-parent" onClick={() => setOpen(open === group.name ? '' : group.name)}>{group.name}<ChevronDown size={16}/></button>{open === group.name && <div className="nested-children">{group.children.map(x => <button key={x} className={chosen === x ? 'chosen' : ''} onClick={() => setChosen(x)}>{x}</button>)}</div>}</div>)}</div>}
      {chosen && <p className="selection-note"><Check size={16}/> Selected: <strong>{chosen}</strong></p>}
    </div>
  </section>;
}

const topics = ['Selenium', 'React JS', 'JavaScript', 'Automation Testing', 'API Testing', 'Java', 'Python', 'Node.js'];
function AutocompletePage() {
  const [mode, setMode] = useState('Single Select'); const [query, setQuery] = useState(''); const [single, setSingle] = useState(''); const [multi, setMulti] = useState([]);
  const matches = useMemo(() => topics.filter(x => x.toLowerCase().includes(query.toLowerCase()) && (mode === 'Single Select' ? x !== single : !multi.includes(x))), [query, single, multi, mode]);
  return <section className="demo-page"><PageHeading title="Autocomplete" description="Type to search and select one or multiple suggestions."/><div className="demo-card"><div className="demo-tabs"><button className={mode === 'Single Select' ? 'selected' : ''} onClick={() => {setMode('Single Select');setQuery('')}}>Single Select</button><button className={mode === 'Multiple Select' ? 'selected' : ''} onClick={() => {setMode('Multiple Select');setQuery('')}}>Multiple Select</button></div>
    {mode === 'Multiple Select' && <div className="selected-chips">{multi.map(x => <span key={x}>{x}<button aria-label={`Remove ${x}`} onClick={() => setMulti(multi.filter(v => v !== x))}>×</button></span>)}</div>}
    <div className="autocomplete-wrap"><input className="demo-input" value={query} onChange={e => setQuery(e.target.value)} placeholder="Type to search..." aria-label="Search suggestions"/>{query && <div className="suggestions">{matches.length ? matches.map(x => <button key={x} onClick={() => {mode === 'Single Select' ? setSingle(x) : setMulti([...multi, x]);setQuery('')}}>{x}</button>) : <div className="no-results">No matching options</div>}</div>}</div>
    {single && mode === 'Single Select' && <p className="selection-note">Selected value: <strong>{single}</strong> <button className="text-button" onClick={() => setSingle('')}>Clear</button></p>}
  </div></section>;
}

const collapseItems = [
  ['What is JALA Academy?', 'JALA Academy focuses on practical, project-oriented learning to help learners prepare for software jobs.'],
  ['Why should I learn every day?', 'Consistent practice helps strengthen your understanding and build confidence with technology.'],
  ['How can I prepare for a job?', 'Build projects, practise technical questions, learn communication skills and apply your knowledge.']
];
function CollapsiblePage() {
  const [mode, setMode] = useState('Single Collapse'); const [opened, setOpened] = useState([]);
  const toggle = i => setOpened(old => mode === 'Single Collapse' ? (old.includes(i) ? [] : [i]) : (old.includes(i) ? old.filter(x => x !== i) : [...old, i]));
  return <section className="demo-page"><PageHeading title="Collapsible Content" description="Expand and collapse information panels."/><div className="demo-card"><div className="demo-tabs"><button className={mode === 'Single Collapse' ? 'selected' : ''} onClick={() => {setMode('Single Collapse');setOpened([])}}>Single Collapse</button><button className={mode === 'Multiple Collapse' ? 'selected' : ''} onClick={() => {setMode('Multiple Collapse');setOpened([])}}>Multiple Collapse</button></div>
    <div className="accordion-list">{collapseItems.map(([title, body], i) => <div className="accordion-item" key={title}><button className="accordion-trigger" aria-expanded={opened.includes(i)} onClick={() => toggle(i)}>{title}<ChevronDown className={opened.includes(i) ? 'rotated' : ''} size={18}/></button>{opened.includes(i) && <div className="accordion-body">{body}</div>}</div>)}</div>
  </div></section>;
}

function ImagesPage() {
  const [images, setImages] = useState([]);
  const addFiles = files => { const next = Array.from(files || []).filter(f => f.type.startsWith('image/')).map(file => ({ id: `${file.name}-${file.lastModified}-${Math.random()}`, name: file.name, url: URL.createObjectURL(file) })); setImages(old => [...old, ...next]); };
  const remove = id => setImages(old => { const item = old.find(x => x.id === id); if (item) URL.revokeObjectURL(item.url); return old.filter(x => x.id !== id); });
  return <section className="demo-page"><PageHeading title="Images" description="Select image files to preview them in the gallery."/><div className="demo-card"><label className="upload-control"><ImagePlus size={20}/> Choose Images<input type="file" accept="image/*" multiple onChange={e => {addFiles(e.target.files);e.target.value=''}}/></label><p className="muted-note">Images are previewed locally in your browser and are not uploaded to a server.</p>{images.length > 0 ? <div className="image-grid">{images.map(img => <div className="uploaded-image" key={img.id}><img src={img.url} alt={img.name}/><div><span title={img.name}>{img.name}</span><button onClick={() => remove(img.id)} aria-label={`Delete ${img.name}`}><X size={17}/></button></div></div>)}</div> : <div className="empty-gallery">No images selected yet.</div>}</div></section>;
}

function SliderPage() { const [value, setValue] = useState(50); return <section className="demo-page"><PageHeading title="Slider" description="Move the slider to change and view the selected value."/><div className="demo-card slider-demo"><label htmlFor="value-slider">Select a value</label><div className="slider-value">{value}</div><input id="value-slider" type="range" min="0" max="100" value={value} onChange={e => setValue(Number(e.target.value))}/><div className="range-labels"><span>0</span><span>100</span></div></div></section>; }

function TooltipsPage() { return <section className="demo-page"><PageHeading title="Tooltip" description="Hover over the button to see its tooltip."/><div className="demo-card tooltip-demo"><span className="tooltip-wrap"><button className="btn primary">Hover to Display Tooltip</button><span className="tooltip-text">This is a sample tooltip message.</span></span></div></section>; }

const popupLinks = [
  { name: 'Popup One', url: 'https://www.google.com/' },
  { name: 'Popup Two', url: 'https://www.tutorialspoint.com/' },
  { name: 'Popup Three', url: 'https://stackoverflow.com/' },
  { name: 'Popup Duplicate', url: 'https://www.w3schools.com/' },
  { name: 'Duplicate Tab', url: 'https://www.geeksforgeeks.org/' },
  { name: 'In Window Popup', url: 'https://jalatechnologies.com/' }
];

function PopupsPage() {
  const [message, setMessage] = useState('');

  const openWebsite = (url) => {
    setMessage('');
    const popup = window.open(
      url,
      '_blank',
      'popup=yes,width=1100,height=750,resizable=yes,scrollbars=yes'
    );

    if (!popup) {
      setMessage('Your browser blocked the popup. Allow popups for this localhost website and try again.');
      return;
    }
    popup.focus();
  };

  const runDialog = (name) => {
    setMessage('');
    if (name === 'Alert Box') {
      window.alert('This is an alert box.');
      return;
    }
    if (name === 'Confirm Box') {
      setMessage(window.confirm('Do you want to continue?')
        ? 'You selected OK.'
        : 'You selected Cancel.');
      return;
    }
    if (name === 'Prompt Box') {
      const answer = window.prompt('Please enter your name:');
      setMessage(answer === null ? 'Prompt cancelled.' : `You entered: ${answer}`);
    }
  };

  return (
    <section className="demo-page">
      <PageHeading
        title="Popup"
        description="Click a button to open its website in a separate browser window. Browser dialogs are shown below."
      />
      <div className="demo-card popup-grid">
        {popupLinks.map(({ name, url }) => (
          <button
            className="btn primary"
            key={name}
            onClick={() => openWebsite(url)}
            title={`Open ${url} in a separate window`}
          >
            {name}
          </button>
        ))}
        {['Alert Box', 'Confirm Box', 'Prompt Box'].map(name => (
          <button
            className="btn primary"
            key={name}
            onClick={() => runDialog(name)}
          >
            {name}
          </button>
        ))}
        {message && <p className="selection-note popup-message" role="status">{message}</p>}
      </div>
    </section>
  );
}

function LinksPage() { return <section className="demo-page"><PageHeading title="Links" description="Examples of useful links."/><div className="demo-card link-list"><a href="https://jalatechnologies.com" target="_blank" rel="noreferrer">JALA Technologies <ExternalLink size={16}/></a><a href="https://react.dev" target="_blank" rel="noreferrer">React Documentation <ExternalLink size={16}/></a><a href="https://developer.mozilla.org" target="_blank" rel="noreferrer">MDN Web Docs <ExternalLink size={16}/></a></div></section>; }

function CSSPropertiesPage() { const [progress, setProgress] = useState(65); return <section className="demo-page"><PageHeading title="CSS Properties" description="Examples of common CSS components and visual properties."/><div className="demo-card css-properties-demo"><h3>Labels</h3><div className="label-examples"><span className="sample-label label-default">Default</span><span className="sample-label label-success">Success</span><span className="sample-label label-info">Info</span><span className="sample-label label-warning">Warning</span><span className="sample-label label-danger">Danger</span></div><h3>Buttons</h3><div className="button-examples"><button className="btn primary">Primary</button><button className="btn secondary">Secondary</button><button className="btn success">Success</button><button className="btn danger">Danger</button></div><h3>Alerts</h3><div className="sample-alert alert-success">Success! Your action was completed.</div><div className="sample-alert alert-info">Info! This is an information message.</div><div className="sample-alert alert-warning">Warning! Please check your details.</div><div className="sample-alert alert-danger">Error! Something needs your attention.</div><h3>Progress Bar</h3><input type="range" min="0" max="100" value={progress} onChange={e => setProgress(Number(e.target.value))}/><div className="progress-track"><div className="progress-fill" style={{width: `${progress}%`}}/></div><p>{progress}% complete</p></div></section>; }

function IFramesPage() { const [url, setUrl] = useState('https://example.com'); const [loaded, setLoaded] = useState('https://example.com'); return <section className="demo-page"><PageHeading title="IFrames" description="Enter a website address to display embedded content when the site permits framing."/><div className="demo-card"><form className="iframe-form" onSubmit={e => {e.preventDefault();let next = url.trim(); if (next && !/^https?:\/\//i.test(next)) next = `https://${next}`; setLoaded(next)}}><input className="demo-input" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com"/><button className="btn primary" type="submit">Load URL</button></form><iframe className="iframe-frame" title="Embedded website" src={loaded} loading="lazy" referrerPolicy="no-referrer"/></div></section>; }

export default function MorePages({ title }) {
  switch (title) {
    case 'Multiple Tabs': return <TabsPage/>;
    case 'Menu': return <MenuPage/>;
    case 'Autocomplete': return <AutocompletePage/>;
    case 'Collapsible Content': return <CollapsiblePage/>;
    case 'Images': return <ImagesPage/>;
    case 'Slider': return <SliderPage/>;
    case 'Tooltips': return <TooltipsPage/>;
    case 'Popups': return <PopupsPage/>;
    case 'Links': return <LinksPage/>;
    case 'CSS Properties': return <CSSPropertiesPage/>;
    case 'iFrames': return <IFramesPage/>;
    default: return <section className="demo-page"><PageHeading title={title}/><div className="demo-card">This section is ready for its content.</div></section>;
  }
}
