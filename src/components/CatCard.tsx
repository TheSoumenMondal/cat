import React from 'react';
import type { CatData } from '../types/cat';
import { GlobeIcon, InfoIcon, ExternalLinkIcon, WeightIcon, ActivityIcon } from './Icons';

interface CatCardProps {
  cat: CatData;
}

export const CatCard: React.FC<CatCardProps> = ({ cat }) => {
  return (
    <div className="card">
      <div className="card-image-wrapper">
        {cat.image ? (
          <img src={cat.image} alt={cat.name} className="card-image" />
        ) : (
          <div className="card-image-fallback">
            No image available
          </div>
        )}
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <div>
            <h2 className="card-title">{cat.name}</h2>
            <div className="card-origin">
              <GlobeIcon />
              <span>{cat.origin} ({cat.country_code})</span>
            </div>
          </div>
          <div className="badge">
            {cat.life_span} yrs
          </div>
        </div>

        <p className="card-description">
          {cat.description}
        </p>

        <div className="tags-container">
          {cat.temperament.split(', ').map((temp, i) => (
            <span key={i} className="tag">{temp}</span>
          ))}
        </div>

        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">
              <WeightIcon width={12} height={12} />
              Weight
            </span>
            <span className="stat-value">{cat.weight.metric} kg</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">
              <ActivityIcon width={12} height={12} />
              Energy Level
            </span>
            <div className="stat-value">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(cat.energy_level / 5) * 100}%` }}></div>
              </div>
              <span>{cat.energy_level}/5</span>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-label">
              <InfoIcon width={12} height={12} />
              Affection
            </span>
            <div className="stat-value">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(cat.affection_level / 5) * 100}%` }}></div>
              </div>
              <span>{cat.affection_level}/5</span>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-label">
              <InfoIcon width={12} height={12} />
              Intelligence
            </span>
            <div className="stat-value">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(cat.intelligence / 5) * 100}%` }}></div>
              </div>
              <span>{cat.intelligence}/5</span>
            </div>
          </div>
        </div>

        <div className="card-footer">
          {cat.wikipedia_url && (
            <a href={cat.wikipedia_url} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Wikipedia
              <ExternalLinkIcon />
            </a>
          )}
          {cat.vetstreet_url && (
            <a href={cat.vetstreet_url} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Vetstreet
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
