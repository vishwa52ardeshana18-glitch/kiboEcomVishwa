const fs = require('fs');
const path = require('path');

class CustomTestReporter {
    constructor(options = {}) {
        this.outputDir = options.outputDir || './reports';
        this.includeAttachments = options.includeAttachments !== false;
        this.testResults = [];
        this.startTime = null;
        this.endTime = null;
    }

    hooks = {
        onBegin: (config, testSuite) => {
            this.startTime = new Date();
            console.log('\n========================================');
            console.log('     CUSTOM TEST REPORTER - STARTED');
            console.log('========================================');
            console.log(`Started at: ${this.startTime.toISOString()}`);
            console.log(`Test suites: ${testSuite.suites.length}`);
            console.log('========================================\n');
        },

        onTestBegin: (test) => {
            console.log(`\n[START] ${test.title}`);
        },

        onTestEnd: (test, result) => {
            const status = result.status === 'passed' ? '✓ PASSED' : '✗ FAILED';
            const duration = ((result.duration) / 1000).toFixed(2);
            console.log(`[${status}] ${test.title} (${duration}s)`);

            this.testResults.push({
                id: test.id,
                title: test.title,
                status: result.status,
                duration: result.duration,
                errors: result.errors,
                attachments: result.attachments,
                annotations: test.annotations
            });

            if (result.errors && result.errors.length > 0) {
                console.log(`  Error: ${result.errors[0].message}`);
            }
        },

        onEnd: (result) => {
            this.endTime = new Date();
            const totalDuration = ((this.endTime - this.startTime) / 1000).toFixed(2);

            console.log('\n========================================');
            console.log('     CUSTOM TEST REPORTER - COMPLETED');
            console.log('========================================');
            console.log(`Finished at: ${this.endTime.toISOString()}`);
            console.log(`Total duration: ${totalDuration}s`);
            console.log(`Total tests: ${result.stats.total}`);
            console.log(`Passed: ${result.stats.passed}`);
            console.log(`Failed: ${result.stats.failed}`);
            console.log(`Skipped: ${result.stats.skipped}`);
            console.log(`TimedOut: ${result.stats.timedOut}`);
            console.log('========================================\n');

            this.generateHtmlReport(result);
            this.generateJsonReport(result);
        }
    };

    generateHtmlReport(result) {
        const totalDuration = ((this.endTime - this.startTime) / 1000).toFixed(2);
        const passRate = result.stats.total > 0 
            ? ((result.stats.passed / result.stats.total) * 100).toFixed(1) 
            : 0;

        const testRows = this.testResults.map((test, index) => {
            const statusClass = test.status === 'passed' ? 'pass' : 'fail';
            const statusIcon = test.status === 'passed' ? '✓' : '✗';
            const duration = (test.duration / 1000).toFixed(2);
            const annotations = test.annotations?.map(a => `<span class="annotation">${a.type}: ${a.description}</span>`).join('') || '';
            
            return `
                <tr class="${statusClass}">
                    <td>${index + 1}</td>
                    <td>${test.title}</td>
                    <td><span class="status ${statusClass}">${statusIcon} ${test.status.toUpperCase()}</span></td>
                    <td>${duration}s</td>
                    <td>${test.errors?.length > 0 ? test.errors[0].message : '-'}</td>
                    <td>${annotations || '-'}</td>
                </tr>
            `;
        }).join('');

        const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Execution Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f5f5f5; padding: 20px; }
        .container { max-width: 1400px; margin: 0 auto; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px; margin-bottom: 20px; }
        .header h1 { font-size: 2em; margin-bottom: 10px; }
        .stats { display: flex; gap: 20px; margin-top: 20px; }
        .stat-box { background: rgba(255,255,255,0.2); padding: 15px 25px; border-radius: 8px; text-align: center; }
        .stat-box .value { font-size: 2em; font-weight: bold; }
        .stat-box .label { font-size: 0.9em; opacity: 0.9; }
        .stat-box.pass { background: rgba(40, 167, 69, 0.3); }
        .stat-box.fail { background: rgba(220, 53, 69, 0.3); }
        .summary { background: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .summary h2 { margin-bottom: 15px; color: #333; }
        .summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
        .summary-item { padding: 15px; background: #f8f9fa; border-radius: 5px; }
        .summary-item label { display: block; color: #666; font-size: 0.85em; margin-bottom: 5px; }
        .summary-item .value { font-size: 1.5em; font-weight: bold; color: #333; }
        table { width: 100%; border-collapse: collapse; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        th { background: #343a40; color: white; padding: 15px; text-align: left; }
        td { padding: 12px 15px; border-bottom: 1px solid #eee; }
        tr:hover { background: #f8f9fa; }
        tr.pass td { border-left: 4px solid #28a745; }
        tr.fail td { border-left: 4px solid #dc3545; }
        .status { padding: 5px 10px; border-radius: 5px; font-weight: bold; font-size: 0.85em; }
        .status.pass { background: #d4edda; color: #155724; }
        .status.fail { background: #f8d7da; color: #721c24; }
        .annotation { background: #e7f3ff; color: #004085; padding: 2px 6px; border-radius: 3px; font-size: 0.8em; margin-right: 5px; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🧪 E2E Test Execution Report</h1>
            <p>Demo Webshop Purchase Flow Automation</p>
            <div class="stats">
                <div class="stat-box">
                    <div class="value">${result.stats.total}</div>
                    <div class="label">Total Tests</div>
                </div>
                <div class="stat-box pass">
                    <div class="value">${result.stats.passed}</div>
                    <div class="label">Passed</div>
                </div>
                <div class="stat-box fail">
                    <div class="value">${result.stats.failed}</div>
                    <div class="label">Failed</div>
                </div>
            </div>
        </div>

        <div class="summary">
            <h2>📊 Test Summary</h2>
            <div class="summary-grid">
                <div class="summary-item">
                    <label>Start Time</label>
                    <div class="value">${this.startTime.toLocaleString()}</div>
                </div>
                <div class="summary-item">
                    <label>End Time</label>
                    <div class="value">${this.endTime.toLocaleString()}</div>
                </div>
                <div class="summary-item">
                    <label>Duration</label>
                    <div class="value">${totalDuration}s</div>
                </div>
                <div class="summary-item">
                    <label>Pass Rate</label>
                    <div class="value">${passRate}%</div>
                </div>
            </div>
        </div>

        <h2 style="margin: 20px 0; color: #333;">📝 Test Results</h2>
        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Test Name</th>
                    <th>Status</th>
                    <th>Duration</th>
                    <th>Error</th>
                    <th>Annotations</th>
                </tr>
            </thead>
            <tbody>
                ${testRows}
            </tbody>
        </table>

        <div class="footer">
            <p>Generated by Custom Test Reporter | Playwright E2E Automation</p>
        </div>
    </div>
</body>
</html>`;

        const outputPath = path.join(this.outputDir, 'custom-report.html');
        fs.mkdirSync(this.outputDir, { recursive: true });
        fs.writeFileSync(outputPath, html);
        console.log(`\n📄 HTML Report generated: ${outputPath}`);
    }

    generateJsonReport(result) {
        const report = {
            metadata: {
                generatedAt: new Date().toISOString(),
                framework: 'Playwright',
                version: '1.x',
                environment: 'Demo Webshop'
            },
            summary: {
                total: result.stats.total,
                passed: result.stats.passed,
                failed: result.stats.failed,
                skipped: result.stats.skipped,
                timedOut: result.stats.timedOut,
                startTime: this.startTime.toISOString(),
                endTime: this.endTime.toISOString(),
                duration: this.endTime - this.startTime
            },
            tests: this.testResults.map(t => ({
                id: t.id,
                title: t.title,
                status: t.status,
                duration: t.duration,
                annotations: t.annotations,
                errors: t.errors?.map(e => e.message) || []
            }))
        };

        const outputPath = path.join(this.outputDir, 'test-results.json');
        fs.writeFileSync(outputPath, JSON.stringify(report, null, 2));
        console.log(`📄 JSON Report generated: ${outputPath}`);
    }
}

module.exports = CustomTestReporter;
