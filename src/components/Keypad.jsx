import React from 'react';
import './Keypad.css';

/**
 * 계산기 키패드 컴포넌트
 * - 표준 사칙연산 및 공학용(Scientific) 버튼 그리드를 렌더링합니다.
 */
export default function Keypad({ onButtonClick, mode, hasInput }) {
  // 표준 계산기 버튼 배치 (iOS 스타일)
  const standardButtons = [
    { label: hasInput ? 'C' : 'AC', type: 'action', class: 'btn-func ios-func' },
    { label: '±', type: 'action', class: 'btn-func ios-func' },
    { label: '%', type: 'operator', class: 'btn-func ios-func' },
    { label: '÷', type: 'operator', class: 'btn-operator ios-operator' },
    
    { label: '7', type: 'number', class: 'btn-num ios-num' },
    { label: '8', type: 'number', class: 'btn-num ios-num' },
    { label: '9', type: 'number', class: 'btn-num ios-num' },
    { label: '×', type: 'operator', class: 'btn-operator ios-operator' },
    
    { label: '4', type: 'number', class: 'btn-num ios-num' },
    { label: '5', type: 'number', class: 'btn-num ios-num' },
    { label: '6', type: 'number', class: 'btn-num ios-num' },
    { label: '-', type: 'operator', class: 'btn-operator ios-operator' },
    
    { label: '1', type: 'number', class: 'btn-num ios-num' },
    { label: '2', type: 'number', class: 'btn-num ios-num' },
    { label: '3', type: 'number', class: 'btn-num ios-num' },
    { label: '+', type: 'operator', class: 'btn-operator ios-operator' },
    
    { label: '0', type: 'number', class: 'btn-num ios-num btn-zero' },
    { label: '.', type: 'number', class: 'btn-num ios-num' },
    { label: '=', type: 'equals', class: 'btn-equals ios-operator' },
  ];

  // 공학용 계산기 확장 버튼
  const scientificButtons = [
    { label: 'sin', type: 'sci', class: 'btn-sci' },
    { label: 'cos', type: 'sci', class: 'btn-sci' },
    { label: 'tan', type: 'sci', class: 'btn-sci' },
    { label: 'log', type: 'sci', class: 'btn-sci' },
    
    { label: 'ln', type: 'sci', class: 'btn-sci' },
    { label: '√', type: 'sci', class: 'btn-sci' },
    { label: 'x²', type: 'sci', class: 'btn-sci' },
    { label: 'x^y', type: 'sci', class: 'btn-sci' },
    
    { label: 'π', type: 'sci', class: 'btn-sci' },
    { label: 'e', type: 'sci', class: 'btn-sci' },
    { label: '(', type: 'sci', class: 'btn-sci' },
    { label: ')', type: 'sci', class: 'btn-sci' },
  ];

  return (
    <div className="calc-keypad-container">
      {/* 공학용 모드일 때만 과학 연산 패드 표시 */}
      {mode === 'scientific' && (
        <div className="sci-grid">
          {scientificButtons.map((btn, idx) => (
            <button
              key={`sci-${idx}`}
              className={`calc-btn ${btn.class}`}
              onClick={() => onButtonClick(btn.label === 'C' ? 'AC' : btn.label, btn.type)}
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}
      {/* 표준 키패드 그리드 */}
      <div className="std-grid">
        {standardButtons.map((btn, idx) => (
          <button
            key={`std-${idx}`}
            className={`calc-btn ${btn.class}`}
            onClick={() => onButtonClick(btn.label === 'C' ? 'AC' : btn.label, btn.type)}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
