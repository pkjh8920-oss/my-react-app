import React from 'react';
import './HistoryDrawer.css';

/**
 * 계산 기록 서랍(History Drawer) 컴포넌트
 * - 과거 계산 기록 목록을 보여주며, 클릭 시 해당 기록을 다시 불러올 수 있습니다.
 */
export default function HistoryDrawer({ history, onSelectHistory, onClearHistory, isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="history-overlay" onClick={onClose}>
      <div className="history-drawer" onClick={(e) => e.stopPropagation()}>
        {/* 드로어 헤더 (제목 및 전체 삭제, 닫기 버튼) */}
        <div className="history-header">
          <h3>계산 기록</h3>
          <div className="history-actions">
            {history.length > 0 && (
              <button className="clear-history-btn" onClick={onClearHistory}>
                전체 삭제
              </button>
            )}
            <button className="close-drawer-btn" onClick={onClose}>×</button>
          </div>
        </div>
        {/* 계산 기록 목록 */}
        <div className="history-list">
          {history.length === 0 ? (
            <div className="empty-history">기록이 없습니다</div>
          ) : (
            history.map((item, index) => (
              <div
                key={index}
                className="history-item"
                onClick={() => {
                  onSelectHistory(item);
                  onClose();
                }}
              >
                <div className="history-expr">{item.expression}</div>
                <div className="history-result">= {item.result}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
