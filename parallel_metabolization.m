try
    graphics_toolkit('gnuplot');
catch
end

tick = 1/60;
interval = 17 * tick;
E_total = 1e-6;
threshold = 1e-8;

raw_data = {
    #'Ammo Reservation', 874.6048656, 540, 0.2;
    #'Archery', 874.7648656, 480, 0.2;
    #'Battle (vertebra)', 826.3548656, 420, 0.2;
    #'Biome Sight', 849.4248656, 300, 0.2;
    #'Builder', 828.1248656, 2700, 0.2;
    #'Calming', 1008.7048656, 720, 0.2;
    #'Crate', 828.7948656, 240, 0.2;
    #'Dangersense', 827.3148656, 600, 0.2;
    #'Endurance', 852.0248656, 600, 0.2;
    #'Featherfall', 7322.7248656, 480, 0.2;
    #'Fishing', 1546.8948656, 480, 0.2;
    #'Flipper', 828.7948656, 480, 0.2;
    #'Gills', 1164.3948656, 240, 0.2;
    #'Gravitation', 7325.3248656, 180, 0.2;
    #'Heartreach', 863.1048656, 480, 0.2;
    #'Hunter', 834.7248656, 480, 0.2;
    #'Inferno', 1011.1048656, 240, 0.2;
    #'Invisibility', 826.2248656, 180, 0.2;
    #'Ironskin (lead ore)', 3159.8648656, 480, 0.2;
    #'Lesser Luck', 838.7948656, 300, 0.2;
    #'Lifeforce', 843.9948656, 480, 0.2;
    #'Love', 891.3048656, 1800, 0.2;
    #'Luck', 838.7948656, 600, 0.2;
    #'Magic Power', 6076.2048656, 240, 0.2;
    #'Mana Regeneration', 6076.3048656, 480, 0.2;
    #'Mining', 996.8148656, 600, 0.2;
    #'Night Owl', 826.7248656, 600, 0.2;
    #'Obsidian Skin', 2029.5948656, 360, 0.2;
    #'Rage', 829.5048656, 240, 0.2;
    #'Regeneration', 828.4048656, 480, 0.2;
    #'Shine', 828.3948656, 600, 0.2;
    #'Sonar', 1164.3948656, 480, 0.2;
    #'Spelunker', 826.2248656, 300, 0.2;
    #'Stink', 826.0048656, 30, 0.2;
    #'Summoning', 911.6048656, 480, 0.2;
    #'Swiftness', 1274.0248656, 480, 0.2;
    #'Thorns', 1274.0048656, 480, 0.2;
    #'Titan', 828.6748656, 480, 0.2;
    #'Torch God''s Flavor', 1181.0048656, 480, 0.2;
    #'Warmth', 834.6048656, 900, 0.2;
    #'Water Walking', 834.8948656, 600, 0.2;
    #'Wrath', 857.0048656, 240, 0.2;
    'Golden Delight', 89461.84, 2880, 0.5;
    'Flask of Ichor', 108510.970, 1200, 0.2
    #'Sake', 2.8, 240, 0.2;
    #'Super Mana Potion', 114827.400, 10, 0.2;
};

num_procs = size(raw_data, 1);
E_j = E_total / num_procs;

item_names = raw_data(:, 1);
s_A = cell2mat(raw_data(:, 2));
s_T = cell2mat(raw_data(:, 3));
s_p = cell2mat(raw_data(:, 4));

mi_final = zeros(num_procs, 1);
ti_final = zeros(num_procs, 1);
n_counts = zeros(num_procs, 1);
cur_t = 0;

fprintf('Mathing...\n');
for j = 1:num_procs
    A = s_A(j); T = s_T(j); p = s_p(j);
    m_local = 0; t_local = 0;
    while true
        cur_t += interval;
        df = (t_local > 0) * max(0, (t_local + T - cur_t) / T);
        m_before = (E_j^(1-p) + (m_local^(1-p) - E_j^(1-p)) * df)^(1/(1-p));
        m_new = m_before + A;
        n_counts(j) += 1;
        if (m_new - m_local) / m_new < threshold || n_counts(j) >= 1000000
            m_local = m_new; t_local = cur_t;
            break;
        end
        m_local = m_new; t_local = cur_t;
    end
    mi_final(j) = m_local;
    ti_final(j) = cur_t;
end

fprintf('Generating Plot and Capturing Peak States...\n');
t_plot = 0:interval:(cur_t + 5000);
m_plot = zeros(size(t_plot));
m_current_states = zeros(num_procs, 1);
t_last_fed = zeros(num_procs, 1);

absolute_peak_mass = -inf;
t_peak = 0;
mass_contributions_at_peak = zeros(num_procs, 1);

current_item = 1;
boluses_eaten = 0;

for i = 1:length(t_plot)
    t = t_plot(i);

    if current_item <= num_procs && t > 0
        j = current_item;
        A = s_A(j); T = s_T(j); p = s_p(j);
        df = (t_last_fed(j) > 0) * max(0, (t_last_fed(j) + T - t) / T);
        m_before = (E_j^(1-p) + (m_current_states(j)^(1-p) - E_j^(1-p)) * df)^(1/(1-p));
        m_current_states(j) = m_before + A;
        t_last_fed(j) = t;
        boluses_eaten += 1;
        if boluses_eaten >= n_counts(current_item)
            current_item += 1;
            boluses_eaten = 0;
        end
    end

    sum_m = 0;
    temp_contributions = zeros(num_procs, 1);
    for j = 1:num_procs
        if t_last_fed(j) > 0
            T = s_T(j); p = s_p(j);
            df_inst = max(0, (t_last_fed(j) + T - t) / T);
            if df_inst > 0
                val = (E_j^(1-p) + (m_current_states(j)^(1-p) - E_j^(1-p)) * df_inst)^(1/(1-p));
                temp_contributions(j) = real(val);
            else
                temp_contributions(j) = E_j;
            end
            sum_m += temp_contributions(j);
        end
    end
    m_plot(i) = sum_m;

    if sum_m > absolute_peak_mass
        absolute_peak_mass = sum_m;
        t_peak = t;
        mass_contributions_at_peak = temp_contributions;
    end
end

filename = 'Terraria_Parallel_Metabolization_Fixed.txt';
fid = fopen(filename, 'w');
header = sprintf('\n================================================================================\n');
header = [header, sprintf('                 REAL-TIME PEAK ANALYSIS               \n')];
header = [header, sprintf('================================================================================\n')];
header = [header, sprintf('%-6s | %-25s | %-12s | %-18s\n', 'Order', 'Item', 'Count', 'Mass at Peak')];
header = [header, sprintf('--------------------------------------------------------------------------------\n')];
fprintf(1, '%s', header); fprintf(fid, '%s', header);

for j = 1:num_procs
    line_str = sprintf(' #%-4d | %-25s | %-12d | %-18.2f\n', j, item_names{j}, n_counts(j), mass_contributions_at_peak(j));
    fprintf(1, '%s', line_str); fprintf(fid, '%s', line_str);
end

footer = sprintf('--------------------------------------------------------------------------------\n');
footer = [footer, sprintf('TOTAL PEAK MASS: %.2f\n', absolute_peak_mass)];
footer = [footer, sprintf('TIME OF PEAK:    %.2f seconds\n', t_peak)];
footer = [footer, sprintf('================================================================================\n')];
fprintf(1, '%s', footer); fprintf(fid, '%s', footer);
fclose(fid);

figure; plot(t_plot, m_plot, 'r', 'LineWidth', 2);
grid on; title('Terrarian Parallel Metabolization');
xlabel('Time (s)'); ylabel('Total Mass (lbm)');
fprintf('Success! Fixed data saved to %s\n', filename);
