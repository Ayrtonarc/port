import React from 'react';
import { useTranslation } from 'react-i18next';
import { getProjectColor } from '../utils/projectVisuals';

const ProjectCard = ({ id, title, description, url, category, stack, result, focus, number }) => {
  const { t } = useTranslation();

  return (
    <article className="project-card">
      <a
        className={`project-card__visual project-color--${getProjectColor(id)}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t('common.openProject')}: ${title}`}
      >
        <span className="project-card__number editorial-micro">{String(number).padStart(2, '0')} / {category}</span>
      </a>

      <div className="project-card__body">
        <span className="project-card__focus editorial-micro">{focus || category}</span>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__text">{description}</p>

        <dl className="project-card__details">
          {stack && (
            <div>
              <dt>{t('common.stack')}</dt>
              <dd>{stack}</dd>
            </div>
          )}
          {result && (
            <div>
              <dt>{t('common.value')}</dt>
              <dd>{result}</dd>
            </div>
          )}
        </dl>

        <a className="editorial-link editorial-micro" href={url} target="_blank" rel="noopener noreferrer">
          {t('common.openProject')} ↗
        </a>
      </div>
    </article>
  );
};

export default ProjectCard;
