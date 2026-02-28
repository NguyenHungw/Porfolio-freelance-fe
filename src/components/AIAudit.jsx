import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Shield, FileSearch, Zap, Cpu, Search, Database, ExternalLink } from 'lucide-react';
import './AIAudit.scss';

const AIAudit = () => {
    const [activeTab, setActiveTab] = React.useState(0);

    const screenshots = [
        {
            url: '/projects/ai-audit/dashboard.png',
            title: 'Dashboard Quản lý',
            desc: 'Danh sách hồ sơ & tiến độ'
        },
        {
            url: '/projects/ai-audit/violations.png',
            title: 'Kiểm toán & Vi phạm',
            desc: 'Tự động phát hiện lỗi sai'
        },
        {
            url: '/projects/ai-audit/chat.png',
            title: 'Trợ lý ảo & OCR',
            desc: 'Truy vấn & bóc tách dữ liệu AI'
        }
    ];

    return (
        <section id="ai-audit" className="section container ai-audit-section">
            <div className="project-badge">Enterprise AI Solution</div>
            <h2 className="section-title">AI Audit System</h2>

            <div className="project-grid">
                <motion.div
                    className="project-info"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="client-info">
                        <span className="label">Đối tác chiến lược:</span>
                        <span className="value mobifone-text">Mobifone</span>
                    </div>

                    <h3 className="project-heading">Hệ thống Kiểm toán & Phân tích Văn bản Thông minh</h3>

                    <p className="project-description">
                        Giải pháp AI doanh nghiệp toàn diện giúp tự động hóa quy trình kiểm soát hồ sơ,
                        phát hiện rủi ro và tối ưu hóa tra cứu dữ liệu quy mô lớn thông qua công nghệ RAG hiện đại.
                    </p>

                    <div className="tech-stack">
                        <span className="tech-tag">FastAPI</span>
                        <span className="tech-tag">RAG / LLM</span>
                        <span className="tech-tag">AI Agents</span>
                        <span className="tech-tag">Clean Architecture</span>
                    </div>

                    <div className="features-list">
                        <div className="feature-item">
                            <Shield className="feature-icon" size={20} />
                            <div>
                                <h4>Kiểm toán Tự động</h4>
                                <p>Phát hiện sai sót, vi phạm và rủi ro trong hồ sơ thanh toán/dự án với độ chính xác cao.</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <Bot className="feature-icon" size={20} />
                            <div>
                                <h4>LLM Agents & RAG</h4>
                                <p>Hệ trợ lý ảo thông minh cho phép truy vấn và tổng hợp thông tin từ hàng triệu văn bản pháp lý.</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <FileSearch className="feature-icon" size={20} />
                            <div>
                                <h4>Trích xuất Đa phương thức</h4>
                                <p>Tự động bóc tách và chuẩn hóa thông tin từ PDF, hình ảnh và bảng tính phức tạp.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="project-visual"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="browser-mockup">
                        <div className="browser-header">
                            <div className="dots"><span></span><span></span><span></span></div>
                            <div className="url-bar">ai-audit.mobifone.vn</div>
                        </div>
                        <div className="browser-content">
                            <motion.img
                                key={activeTab}
                                src={screenshots[activeTab].url}
                                alt={screenshots[activeTab].title}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    </div>

                    <div className="visual-controls">
                        {screenshots.map((s, i) => (
                            <button
                                key={i}
                                className={`control-tab ${activeTab === i ? 'active' : ''}`}
                                onClick={() => setActiveTab(i)}
                            >
                                <span className="tab-title">{s.title}</span>
                                <span className="tab-desc">{s.desc}</span>
                            </button>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AIAudit;
