import React from 'react';
import './Display.css';

/**
 * 계산기 상단 디스플레이 컴포넌트
 * - 계산 식(expression)과 현재 입력 중인 값/결과(currentInput)를 표시합니다.
 */
export default function Display({ expression, currentInput, memoryActive }) {
  return (
    <div className="calc-display">
      {/* 상단: 이전 계산 식 및 메모리(M) 상태 표시 */}
      <div className="calc-display-top">
        {memoryActive && <span className="memory-indicator" title="메모리 활성">M</span>}
        <span className="expression">{expression || '0'}</span>
      </div>
      {/* 메인: 현재 입력된 숫자 또는 결과값 표시 */}
      <div className="calc-display-main" tabIndex="0" aria-label="결과 디스플레이">
        {currentInput}
      </div>
    </div>
  );
}
