
import { FormEvent, useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Plus,
  Trash2,
  Sparkles,
  Lightbulb,
  Search,
  ArrowRight,
} from 'lucide-react';

import { skillApi, userSkillApi } from '../api';
import type { SkillLevel, SkillType, UserSkill } from '../api/types';
import { Empty, ErrorBox, Loading } from '../components/Feedback';
import { useFetch } from '../hooks/useFetch';
import { errorMessage } from '../utils/error';

const LEVELS: SkillLevel[] = [
  'BEGINNER',
  'INTERMEDIATE',
  'ADVANCED',
  'EXPERT',
];

function SkillList({
  items,
  onRemove,
  emptyText,
  type,
}: {
  items: UserSkill[];
  onRemove: (id: number) => void;
  emptyText: string;
  type: 'OFFERED' | 'WANTED';
}) {
  if (items.length === 0) {
    return (
      <div className="skills-empty">
        <div className="skills-empty-icon">
          {type === 'OFFERED' ? <BookOpen size={25} /> : <GraduationCap size={25} />}
        </div>
        <Empty text={emptyText} />
      </div>
    );
  }

  return (
    <div className="skills-list">
      {items.map((us) => (
        <article className="my-skill-card" key={us.id}>
          <div className={`my-skill-icon ${type === 'OFFERED' ? 'teach' : 'learn'}`}>
            {type === 'OFFERED' ? (
              <BookOpen size={21} />
            ) : (
              <GraduationCap size={21} />
            )}
          </div>

          <div className="my-skill-info">
            <div className="my-skill-title">
              <strong>{us.skill.name}</strong>
              <span className="skill-level-chip">
                {us.level ?? 'BEGINNER'}
              </span>
            </div>

            <span className="my-skill-category">
              {us.skill.category || 'General'}
            </span>

            {us.description && (
              <p className="my-skill-description">{us.description}</p>
            )}
          </div>

          <button
            type="button"
            className="skill-remove-button"
            onClick={() => onRemove(us.id)}
            aria-label={`Remove ${us.skill.name}`}
            title="Remove skill"
          >
            <Trash2 size={17} />
          </button>
        </article>
      ))}
    </div>
  );
}

export default function MySkills() {
  const mine = useFetch(() => userSkillApi.mine(), []);
  const catalogue = useFetch(() => skillApi.list(), []);

  const [skillId, setSkillId] = useState('');
  const [type, setType] = useState<SkillType>('OFFERED');
  const [level, setLevel] = useState<SkillLevel>('BEGINNER');
  const [description, setDescription] = useState('');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);

  async function add(e: FormEvent) {
    e.preventDefault();

    if (!skillId) {
      setError('Please select a skill.');
      return;
    }

    setError('');

    try {
      await userSkillApi.add({
        skillId: Number(skillId),
        type,
        level,
        description: description.trim() || undefined,
      });

      setDescription('');
      await mine.reload();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function remove(id: number) {
    setError('');

    try {
      await userSkillApi.remove(id);
      await mine.reload();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function createSkill() {
    if (!newName.trim()) {
      setError('Please enter a skill name.');
      return;
    }

    setError('');
    setCreating(true);

    try {
      const created = await skillApi.create({
        name: newName.trim(),
        category: newCategory.trim() || undefined,
      });

      setNewName('');
      setNewCategory('');
      await catalogue.reload();
      setSkillId(String(created.id));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setCreating(false);
    }
  }

  const offered = mine.data?.filter((s) => s.type === 'OFFERED') ?? [];
  const wanted = mine.data?.filter((s) => s.type === 'WANTED') ?? [];

  return (
    <div className="my-skills-page">
      {/* Page heading */}
      <section className="my-skills-header">
        <div>
          <span className="skills-eyebrow">
            <Sparkles size={15} /> YOUR PERSONAL SKILL LIBRARY
          </span>

          <h1>My Skills</h1>

          <p>
            Share what you know and discover what you want to learn.
            Your skills help us find the right exchange partners.
          </p>
        </div>

        <div className="skills-header-art">
          <div className="skills-header-art-icon">
            <GraduationCap size={45} />
          </div>
          <span>✦</span>
        </div>
      </section>

      {/* Overview cards */}
      <section className="skills-overview">
        <div className="skills-overview-card">
          <div className="overview-icon teach">
            <BookOpen size={22} />
          </div>
          <div>
            <span>Skills I can teach</span>
            <strong>{mine.data ? offered.length : '—'}</strong>
          </div>
        </div>

        <div className="skills-overview-card">
          <div className="overview-icon learn">
            <GraduationCap size={22} />
          </div>
          <div>
            <span>Skills I want to learn</span>
            <strong>{mine.data ? wanted.length : '—'}</strong>
          </div>
        </div>

        <div className="skills-overview-card">
          <div className="overview-icon total">
            <Lightbulb size={22} />
          </div>
          <div>
            <span>Total skills</span>
            <strong>{mine.data ? mine.data.length : '—'}</strong>
          </div>
        </div>
      </section>

      {/* Add skill form */}
      <section className="add-skill-section">
        <div className="add-skill-heading">
          <div className="add-skill-heading-icon">
            <Plus size={22} />
          </div>
          <div>
            <h2>Add a new skill</h2>
            <p>Tell the community what you can teach or want to learn.</p>
          </div>
        </div>

        <ErrorBox message={error || mine.error || catalogue.error} />

        <form className="add-skill-form" onSubmit={add}>
          <div className="skill-form-grid">
            <div className="skill-form-field">
              <label htmlFor="skill-select">Choose a skill</label>
              <select
                id="skill-select"
                value={skillId}
                onChange={(e) => setSkillId(e.target.value)}
                required
              >
                <option value="">Select a skill...</option>
                {catalogue.data?.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="skill-form-field">
              <label htmlFor="skill-type">I want to...</label>
              <select
                id="skill-type"
                value={type}
                onChange={(e) => setType(e.target.value as SkillType)}
              >
                <option value="OFFERED">Teach this skill</option>
                <option value="WANTED">Learn this skill</option>
              </select>
            </div>

            <div className="skill-form-field">
              <label htmlFor="skill-level">My proficiency</label>
              <select
                id="skill-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as SkillLevel)}
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l.charAt(0) + l.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>

            <div className="skill-form-field">
              <label htmlFor="skill-description">Short note (optional)</label>
              <input
                id="skill-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                placeholder="E.g. 2 years of experience"
              />
            </div>
          </div>

          <button type="submit" className="add-skill-button">
            <Plus size={18} /> Add to my skills
          </button>
        </form>

        {/* Create new catalogue skill */}
        <details className="create-skill-details">
          <summary>
            <Search size={17} />
            Can't find your skill? Create a new one
          </summary>

          <div className="create-skill-fields">
            <input
              placeholder="Enter skill name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              maxLength={100}
            />

            <input
              placeholder="Enter category (optional)"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              maxLength={100}
            />

            <button
              type="button"
              className="create-skill-button"
              onClick={createSkill}
              disabled={creating}
            >
              {creating ? 'Creating...' : 'Create skill'}
              {!creating && <ArrowRight size={16} />}
            </button>
          </div>
        </details>
      </section>

      {/* Loading */}
      {mine.loading && !mine.data && <Loading />}

      {/* My skill collections */}
      <section className="my-skills-collections">
        <div className="skills-collection-heading">
          <div>
            <span className="skills-eyebrow">YOUR COLLECTION</span>
            <h2>Manage your skills</h2>
            <p>Update your teaching and learning interests.</p>
          </div>
        </div>

        <div className="skill-collection-grid">
          <section className="skill-collection-panel">
            <div className="collection-panel-heading">
              <div className="collection-panel-icon teach">
                <BookOpen size={21} />
              </div>
              <div>
                <h3>I can teach</h3>
                <span>{offered.length} skills listed</span>
              </div>
            </div>

            <SkillList
              items={offered}
              onRemove={remove}
              type="OFFERED"
              emptyText="No teaching skills yet. Add something you can share!"
            />
          </section>

          <section className="skill-collection-panel">
            <div className="collection-panel-heading">
              <div className="collection-panel-icon learn">
                <GraduationCap size={21} />
              </div>
              <div>
                <h3>I want to learn</h3>
                <span>{wanted.length} learning interests</span>
              </div>
            </div>

            <SkillList
              items={wanted}
              onRemove={remove}
              type="WANTED"
              emptyText="No learning interests yet. Add a skill you'd love to learn!"
            />
          </section>
        </div>
      </section>
    </div>
  );
}
