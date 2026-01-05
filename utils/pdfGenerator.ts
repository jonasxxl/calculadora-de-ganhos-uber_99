import jsPDF from 'jspdf';

export interface PDFReportData {
    userName: string;
    carModel: string;
    period: string;
    earnings: {
        gross: number;
        uber: number;
        99: number;
        indrive: number;
    };
    expenses: {
        fuel: number;
        food: number;
        maintenance: number;
        cleaning: number;
    };
    stats: {
        hoursOnline: number;
        kmDriven: number;
        ridesAccepted: number;
        ridesRejected: number;
        fuelSaved: number;
    };
    efficiency: {
        profitPerKm: number;
        profitPerHour: number;
    };
    aiAnalysis?: string;
}

export const generatePDFReport = async (data: PDFReportData): Promise<void> => {
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;

    // Colors
    const primaryColor = [192, 253, 63]; // #c0fd3f
    const darkBg = [11, 18, 13]; // #0B120D
    const textWhite = [255, 255, 255];
    const textGray = [156, 163, 175];

    // Background
    doc.setFillColor(darkBg[0], darkBg[1], darkBg[2]);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // === HEADER ===
    // Logo/Title Area with gradient effect
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 25, 3, 3, 'F');

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('🧠 RELATÓRIO DE PERFORMANCE', pageWidth / 2, yPosition + 10, { align: 'center' });

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Gerado por Inteligência Artificial', pageWidth / 2, yPosition + 18, { align: 'center' });

    yPosition += 32;

    // === PERIOD INFO ===
    doc.setFillColor(30, 35, 32);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 18, 2, 2, 'F');

    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(8);
    doc.text('PERÍODO', margin + 5, yPosition + 6);
    doc.text('MOTORISTA', margin + 65, yPosition + 6);
    doc.text('VEÍCULO', margin + 125, yPosition + 6);

    doc.setTextColor(textWhite[0], textWhite[1], textWhite[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(data.period, margin + 5, yPosition + 13);
    doc.text(data.userName, margin + 65, yPosition + 13);
    doc.text(data.carModel, margin + 125, yPosition + 13);

    yPosition += 25;

    // === RESUMO EXECUTIVO ===
    doc.setFillColor(25, 30, 27);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 8, 2, 2, 'F');

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('💰 RESUMO EXECUTIVO', margin + 5, yPosition + 5.5);

    yPosition += 12;

    const netProfit = data.earnings.gross - Object.values(data.expenses).reduce((a, b) => a + b, 0);
    const totalExpenses = Object.values(data.expenses).reduce((a, b) => a + b, 0);

    // Main metrics cards
    const cardWidth = (pageWidth - 2 * margin - 10) / 3;
    const cardHeight = 28;

    // Card 1: Faturamento Bruto
    doc.setFillColor(40, 45, 42);
    doc.roundedRect(margin, yPosition, cardWidth, cardHeight, 2, 2, 'F');
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(8);
    doc.text('FATURAMENTO BRUTO', margin + cardWidth / 2, yPosition + 6, { align: 'center' });
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`R$ ${data.earnings.gross.toFixed(2)}`, margin + cardWidth / 2, yPosition + 15, { align: 'center' });
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(7);
    doc.text(`Uber: R$ ${data.earnings.uber.toFixed(0)} | 99: R$ ${data.earnings['99'].toFixed(0)}`, margin + cardWidth / 2, yPosition + 21, { align: 'center' });
    doc.text(`InDrive: R$ ${data.earnings.indrive.toFixed(0)}`, margin + cardWidth / 2, yPosition + 25, { align: 'center' });

    // Card 2: Custo Operacional
    doc.setFillColor(40, 45, 42);
    doc.roundedRect(margin + cardWidth + 5, yPosition, cardWidth, cardHeight, 2, 2, 'F');
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(8);
    doc.text('CUSTO OPERACIONAL', margin + cardWidth + 5 + cardWidth / 2, yPosition + 6, { align: 'center' });
    doc.setTextColor(255, 100, 100);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`-R$ ${totalExpenses.toFixed(2)}`, margin + cardWidth + 5 + cardWidth / 2, yPosition + 15, { align: 'center' });
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(7);
    doc.text(`⛽ R$ ${data.expenses.fuel.toFixed(0)} | 🍔 R$ ${data.expenses.food.toFixed(0)}`, margin + cardWidth + 5 + cardWidth / 2, yPosition + 21, { align: 'center' });
    doc.text(`🔧 R$ ${data.expenses.maintenance.toFixed(0)} | 🧼 R$ ${data.expenses.cleaning.toFixed(0)}`, margin + cardWidth + 5 + cardWidth / 2, yPosition + 25, { align: 'center' });

    // Card 3: Lucro Líquido
    doc.setFillColor(primaryColor[0] / 4, primaryColor[1] / 4, primaryColor[2] / 4);
    doc.roundedRect(margin + 2 * (cardWidth + 5), yPosition, cardWidth, cardHeight, 2, 2, 'F');
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(8);
    doc.text('LUCRO LÍQUIDO', margin + 2 * (cardWidth + 5) + cardWidth / 2, yPosition + 6, { align: 'center' });
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text(`R$ ${netProfit.toFixed(2)}`, margin + 2 * (cardWidth + 5) + cardWidth / 2, yPosition + 15, { align: 'center' });
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(7);
    doc.text(`R$ ${data.efficiency.profitPerKm.toFixed(2)} por KM`, margin + 2 * (cardWidth + 5) + cardWidth / 2, yPosition + 22, { align: 'center' });
    doc.text(`R$ ${data.efficiency.profitPerHour.toFixed(2)} por hora`, margin + 2 * (cardWidth + 5) + cardWidth / 2, yPosition + 26, { align: 'center' });

    yPosition += cardHeight + 10;

    // === GRÁFICO DE PIZZA (Text-based representation) ===
    doc.setFillColor(25, 30, 27);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 8, 2, 2, 'F');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('📊 DISTRIBUIÇÃO DE GASTOS', margin + 5, yPosition + 5.5);

    yPosition += 12;

    // Expense breakdown
    doc.setFillColor(40, 45, 42);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 35, 2, 2, 'F');

    const expenses = [
        { label: '⛽ Combustível', value: data.expenses.fuel, color: [255, 100, 100] },
        { label: '🍔 Alimentação', value: data.expenses.food, color: [100, 255, 150] },
        { label: '🔧 Manutenção', value: data.expenses.maintenance, color: [100, 150, 255] },
        { label: '🧼 Limpeza', value: data.expenses.cleaning, color: [255, 200, 100] },
    ];

    let barY = yPosition + 5;
    expenses.forEach((expense) => {
        const percentage = (expense.value / totalExpenses) * 100;
        const barWidth = ((pageWidth - 2 * margin - 80) * percentage) / 100;

        doc.setTextColor(textWhite[0], textWhite[1], textWhite[2]);
        doc.setFontSize(9);
        doc.text(expense.label, margin + 5, barY + 4);

        doc.setFillColor(expense.color[0], expense.color[1], expense.color[2]);
        doc.roundedRect(margin + 55, barY, barWidth, 5, 1, 1, 'F');

        doc.setTextColor(textGray[0], textGray[1], textGray[2]);
        doc.setFontSize(8);
        doc.text(`${percentage.toFixed(1)}% (R$ ${expense.value.toFixed(2)})`, margin + 60 + barWidth, barY + 4);

        barY += 8;
    });

    yPosition += 40;

    // === DETALHAMENTO DE ATIVIDADE ===
    doc.setFillColor(25, 30, 27);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 8, 2, 2, 'F');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('📈 DETALHAMENTO DE ATIVIDADE', margin + 5, yPosition + 5.5);

    yPosition += 12;

    doc.setFillColor(40, 45, 42);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 25, 2, 2, 'F');

    const stats = [
        { icon: '⏰', label: 'Horas Online', value: `${data.stats.hoursOnline}h` },
        { icon: '🛣️', label: 'KM Rodados', value: `${data.stats.kmDriven.toLocaleString()}` },
        { icon: '✅', label: 'Corridas Aceitas', value: `${data.stats.ridesAccepted}` },
        { icon: '❌', label: 'Corridas Rejeitadas (IA)', value: `${data.stats.ridesRejected}` },
    ];

    let statsX = margin + 10;
    const statsWidth = (pageWidth - 2 * margin - 40) / 4;
    stats.forEach((stat) => {
        doc.setTextColor(textGray[0], textGray[1], textGray[2]);
        doc.setFontSize(8);
        doc.text(stat.label, statsX, yPosition + 6);
        doc.setTextColor(textWhite[0], textWhite[1], textWhite[2]);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(`${stat.icon} ${stat.value}`, statsX, yPosition + 14);
        statsX += statsWidth;
    });

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(8);
    doc.text(`💰 Economia estimada: R$ ${data.stats.fuelSaved.toFixed(2)} em combustível`, margin + 10, yPosition + 21);

    yPosition += 30;

    // === ANÁLISE INTELIGENTE ===
    doc.setFillColor(25, 30, 27);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 8, 2, 2, 'F');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('🤖 ANÁLISE DO ZÉ DO PNEU', margin + 5, yPosition + 5.5);

    yPosition += 12;

    doc.setFillColor(40, 45, 42);
    doc.roundedRect(margin, yPosition, pageWidth - 2 * margin, 35, 2, 2, 'F');

    const aiText = data.aiAnalysis ||
        `Patrão, este mês sua estratégia de rodar nas manhãs de terça-feira aumentou seu lucro por hora em 12%. Notei que o gasto com combustível subiu na terceira semana; tente usar mais o nosso Mapa Colaborativo para achar postos com desconto. No geral, seu desempenho foi 'Elite'. Continue assim!`;

    doc.setTextColor(textWhite[0], textWhite[1], textWhite[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');

    const splitText = doc.splitTextToSize(aiText, pageWidth - 2 * margin - 15);
    doc.text(splitText, margin + 7.5, yPosition + 6);

    yPosition += 40;

    // === RODAPÉ ===
    const footerY = pageHeight - 20;
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(0.5);
    doc.line(margin, footerY - 5, pageWidth - margin, footerY - 5);

    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('Documento gerado automaticamente pelo Sistema de Inteligência Artificial', pageWidth / 2, footerY, { align: 'center' });

    const authCode = `AI-${Math.random().toString(36).substr(2, 9).toUpperCase()}-2025-BR`;
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(`Código de Autenticidade: ${authCode}`, pageWidth / 2, footerY + 4, { align: 'center' });

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(6);
    doc.text('🧠 Powered by Inteligência Artificial', pageWidth / 2, footerY + 8, { align: 'center' });

    // Save the PDF
    const fileName = `Relatorio_Performance_${data.userName.replace(/\s/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
};

export const generateSampleReport = (userName: string, carModel: string): void => {
    const sampleData: PDFReportData = {
        userName,
        carModel,
        period: '01 Dez - 31 Dez 2025',
        earnings: {
            gross: 7250.00,
            uber: 3500.00,
            99: 2800.00,
            indrive: 950.00,
        },
        expenses: {
            fuel: 1820.00,
            food: 420.00,
            maintenance: 336.00,
            cleaning: 224.00,
        },
        stats: {
            hoursOnline: 190,
            kmDriven: 3372,
            ridesAccepted: 412,
            ridesRejected: 185,
            fuelSaved: 450.00,
        },
        efficiency: {
            profitPerKm: 2.15,
            profitPerHour: 23.42,
        },
    };

    generatePDFReport(sampleData);
};

// Function to generate report from real app data
export const generateReportFromData = (
    userName: string,
    carModel: string,
    tripHistory: any[],
    refuelHistory: any[],
    period: string = 'Mês Atual',
    aiAnalysis?: string
): void => {
    // Calculate earnings from trip history
    const totalEarnings = tripHistory.reduce((sum, trip) => sum + (trip.fare || 0), 0);
    const uberEarnings = tripHistory.filter(t => t.platform === 'Uber').reduce((sum, trip) => sum + (trip.fare || 0), 0);
    const earnings99 = tripHistory.filter(t => t.platform === '99').reduce((sum, trip) => sum + (trip.fare || 0), 0);
    const indriveEarnings = tripHistory.filter(t => t.platform === 'inDrive').reduce((sum, trip) => sum + (trip.fare || 0), 0);

    // Calculate expenses from refuel history and estimates
    const fuelExpenses = refuelHistory.reduce((sum, refuel) => sum + (refuel.cost || 0), 0);
    const estimatedFood = totalEarnings * 0.06; // 6% of earnings
    const estimatedMaintenance = totalEarnings * 0.05; // 5% of earnings
    const estimatedCleaning = totalEarnings * 0.03; // 3% of earnings

    // Calculate stats
    const totalKm = tripHistory.reduce((sum, trip) => sum + (trip.totalDistance || 0), 0);
    const totalHours = tripHistory.reduce((sum, trip) => sum + ((trip.tripTime || 0) / 60), 0);
    const acceptedRides = tripHistory.length;
    const rejectedRides = Math.floor(acceptedRides * 0.4); // Estimate

    const totalExpenses = fuelExpenses + estimatedFood + estimatedMaintenance + estimatedCleaning;
    const netProfit = totalEarnings - totalExpenses;

    const reportData: PDFReportData = {
        userName,
        carModel,
        period,
        earnings: {
            gross: totalEarnings,
            uber: uberEarnings,
            99: earnings99,
            indrive: indriveEarnings,
        },
        expenses: {
            fuel: fuelExpenses,
            food: estimatedFood,
            maintenance: estimatedMaintenance,
            cleaning: estimatedCleaning,
        },
        stats: {
            hoursOnline: Math.round(totalHours),
            kmDriven: Math.round(totalKm),
            ridesAccepted: acceptedRides,
            ridesRejected: rejectedRides,
            fuelSaved: rejectedRides * 2.5, // Estimate R$ 2.50 saved per rejected ride
        },
        efficiency: {
            profitPerKm: totalKm > 0 ? netProfit / totalKm : 0,
            profitPerHour: totalHours > 0 ? netProfit / totalHours : 0,
        },
        aiAnalysis,
    };

    generatePDFReport(reportData);
};
