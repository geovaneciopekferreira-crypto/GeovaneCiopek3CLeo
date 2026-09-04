import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.awt.*;

public class SiteFaltaDeAgua {

    public static void main(String[] args) {
        // Garante que a interface seja criada na Thread de Eventos do Swing
        SwingUtilities.invokeLater(() -> {
            JFrame frame = new JFrame("Gota de Consciência | A Crise Global da Água");
            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            frame.setSize(900, 700);
            frame.setLocationRelativeTo(null);

            // Container Principal com Rolagem
            JPanel mainPanel = new JPanel();
            mainPanel.setLayout(new BoxLayout(mainPanel, BoxLayout.Y_AXIS));
            mainPanel.setBackground(Color.decode("#0d1b2a"));

            JScrollPane scrollPane = new JScrollPane(mainPanel);
            scrollPane.getVerticalScrollBar().setUnitIncrement(16);
            scrollPane.setBorder(null);

            // --- HEADER ---
            JPanel headerPanel = new JPanel();
            headerPanel.setLayout(new BoxLayout(headerPanel, BoxLayout.Y_AXIS));
            headerPanel.setBackground(Color.decode("#1b263b"));
            headerPanel.setBorder(BorderFactory.createCompoundBorder(
                    BorderFactory.createMatteBorder(0, 0, 3, 0, Color.decode("#00b4d8")),
                    new EmptyBorder(30, 20, 30, 20)
            ));

            JLabel titleLabel = new JLabel("Gota de Consciência");
            titleLabel.setFont(new Font("Segoe UI", Font.BOLD, 32));
            titleLabel.setForeground(Color.decode("#90e0ef"));
            titleLabel.setAlignmentX(Component.CENTER_ALIGNMENT);

            JLabel subtitleLabel = new JLabel("A escassez de água no planeta e o nosso papel para mudar o futuro");
            subtitleLabel.setFont(new Font("Segoe UI", Font.PLAIN, 16));
            subtitleLabel.setForeground(Color.decode("#e0e1dd"));
            subtitleLabel.setAlignmentX(Component.CENTER_ALIGNMENT);

            headerPanel.add(titleLabel);
            headerPanel.add(Box.createRigidArea(new Dimension(0, 10)));
            headerPanel.add(subtitleLabel);

            mainPanel.add(headerPanel);
            mainPanel.add(Box.createRigidArea(new Dimension(0, 20)));

            // --- CONTEÚDO PRINCIPAL ---
            JPanel contentPanel = new JPanel();
            contentPanel.setLayout(new BoxLayout(contentPanel, BoxLayout.Y_AXIS));
            contentPanel.setBackground(Color.decode("#0d1b2a"));
            contentPanel.setBorder(new EmptyBorder(0, 40, 20, 40));

            // Card 1: Cenário Global
            contentPanel.add(createCard(
                    "O Cenário Global",
                    "<html>Embora cerca de 71% da superfície da Terra seja coberta por água, apenas 2,5% desse total é água doce. " +
                    "A maior parte está presa em geleiras, deixando menos de 1% acessível para o consumo humano, agricultura e indústria.</html>",
                    createStatsPanel()
            ));

            contentPanel.add(Box.createRigidArea(new Dimension(0, 20)));

            // Card 2: Causas
            contentPanel.add(createCard(
                    "Principais Causas da Escassez",
                    "<html>A escassez de água não é apenas um fenômeno natural, mas o resultado de ações humanas contínuas:<br><br>" +
                    "• <b>Desperdício e Mau Uso:</b> Práticas agrícolas ineficientes e perdas na distribuição urbana.<br>" +
                    "• <b>Poluição de Fontes Naturais:</b> Descarte inadequado de esgoto, resíduos industriais e agrotóxicos.<br>" +
                    "• <b>Mudanças Climáticas:</b> Alterações nos padrões de chuva provocando secas prolongadas.<br>" +
                    "• <b>Crescimento Populacional:</b> Aumento constante do consumo doméstico e industrial.</html>",
                    null
            ));

            contentPanel.add(Box.createRigidArea(new Dimension(0, 20)));

            // Card 3: Soluções
            contentPanel.add(createCard(
                    "O Que Podemos Fazer?",
                    "<html>Pequenas atitudes do dia a dia e grandes políticas públicas fazem a diferença:<br><br>" +
                    "• <b>Uso Consciente:</b> Reduzir o tempo de banho, fechar torneiras e reaproveitar água da chuva.<br>" +
                    "• <b>Tecnologia e Inovação:</b> Investimento em dessalinização, reuso de águas cinzas e irrigação eficiente.<br>" +
                    "• <b>Preservação Ambiental:</b> Proteção de nascentes, reflorestamento e combate ao desmatamento.</html>",
                    null
            ));

            mainPanel.add(contentPanel);

            // --- FOOTER ---
            JPanel footerPanel = new JPanel();
            footerPanel.setBackground(Color.decode("#1b263b"));
            footerPanel.setBorder(new EmptyBorder(15, 10, 15, 10));
            
            JLabel footerLabel = new JLabel("© 2026 Projeto Gota de Consciência — Conscientização sobre os Recursos Hídricos.");
            footerLabel.setForeground(Color.decode("#778da9"));
            footerLabel.setFont(new Font("Segoe UI", Font.PLAIN, 12));
            footerPanel.add(footerLabel);

            mainPanel.add(footerPanel);

            frame.add(scrollPane);
            frame.setVisible(true);
        });
    }

    // Método auxiliar para criar cards estilizados
    private static JPanel createCard(String title, String htmlBody, JPanel extraComponent) {
        JPanel card = new JPanel();
        card.setLayout(new BorderLayout());
        card.setBackground(Color.decode("#1b263b"));
        card.setBorder(BorderFactory.createCompoundBorder(
                BorderFactory.createMatteBorder(0, 5, 0, 0, Color.decode("#00b4d8")),
                new EmptyBorder(20, 20, 20, 20)
        ));

        JLabel titleLabel = new JLabel(title);
        titleLabel.setFont(new Font("Segoe UI", Font.BOLD, 20));
        titleLabel.setForeground(Color.decode("#00b4d8"));
        titleLabel.setBorder(new EmptyBorder(0, 0, 10, 0));

        JLabel bodyLabel = new JLabel(htmlBody);
        bodyLabel.setFont(new Font("Segoe UI", Font.PLAIN, 14));
        bodyLabel.setForeground(Color.decode("#e0e1dd"));

        card.add(titleLabel, BorderLayout.NORTH);
        card.add(bodyLabel, BorderLayout.CENTER);

        if (extraComponent != null) {
            card.add(extraComponent, BorderLayout.SOUTH);
        }

        return card;
    }

    // Método para criar o painel de estatísticas estilizado
    private static JPanel createStatsPanel() {
        JPanel grid = new JPanel(new GridLayout(1, 3, 15, 0));
        grid.setBackground(Color.decode("#1b263b"));
        grid.setBorder(new EmptyBorder(15, 0, 0, 0));

        grid.add(createStatBox("2 BI", "de pessoas vivem em países com alto estresse hídrico."));
        grid.add(createStatBox("1 em 4", "crianças viverá em áreas de escassez extrema até 2040."));
        grid.add(createStatBox("< 1%", "de toda a água do planeta está disponível para consumo."));

        return grid;
    }

    private static JPanel createStatBox(String number, String text) {
        JPanel box = new JPanel();
        box.setLayout(new BoxLayout(box, BoxLayout.Y_AXIS));
        box.setBackground(Color.decode("#0d1b2a"));
        box.setBorder(BorderFactory.createCompoundBorder(
                BorderFactory.createLineBorder(Color.decode("#415a77"), 1),
                new EmptyBorder(15, 10, 15, 10)
        ));

        JLabel numLabel = new JLabel(number);
        numLabel.setFont(new Font("Segoe UI", Font.BOLD, 24));
        numLabel.setForeground(Color.decode("#ff6b6b"));
        numLabel.setAlignmentX(Component.CENTER_ALIGNMENT);

        JLabel textLabel = new JLabel("<html><center>" + text + "</center></html>");
        textLabel.setFont(new Font("Segoe UI", Font.PLAIN, 12));
        textLabel.setForeground(Color.decode("#e0e1dd"));
        textLabel.setAlignmentX(Component.CENTER_ALIGNMENT);

        box.add(numLabel);
        box.add(Box.createRigidArea(new Dimension(0, 5)));
        box.add(textLabel);

        return box;
    }
}
