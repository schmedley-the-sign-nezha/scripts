clear; clc;

R = 8.31447;
T_temp = 293.15;
d_mol = 0.02896;
gamma = 1.4;
P2 = 32915337.295028;
V1 = 0.015625;
e_W = 10;
g = 32;
h = 4;

inv_base = 5530650903239172871443636708.94639;
arr_base = 2039336358.868;

sim_mass = 0;         % mass at t=0
step = 1/20;        % step size (0.05s)
t_max = 6000;         % max seconds
digest_pot = 180;     % time to metabolize potions/splash
digest_arr = 22;      % time to metabolize arrows
target = 1E-6;        % extinction value
shape = 1.01;         % shape factor

N = 50;               % iterations

inv_val     = zeros(1, N);
gun_val     = zeros(1, N);
cha_val     = zeros(1, N);
pot_val     = zeros(1, N);
spl_val     = zeros(1, N);
arr_val     = zeros(1, N);
max_pot_val = zeros(1, N);
max_spl_val = zeros(1, N);
max_arr_val = zeros(1, N);
num_pot_val = zeros(1, N);
num_spl_val = zeros(1, N);
num_arr_val = zeros(1, N);

function max_m = get_max_digestion(m0, dt, t_max, c, interval_time, p, A, T, E)
    t = 0:dt:t_max;
    m = zeros(size(t));
    m_i = m0;
    t_i = 0;
    next_bolus_time = 0;

    for k = 1:length(t)
        current_t = t(k);

        if current_t >= next_bolus_time && c > 0
            if k > 1
                tau_before = max(0, (t_i + T - current_t)/T);
                m_i = (E^(1-p) + (m_i^(1-p) - E^(1-p)) * tau_before)^(1/(1-p));
            endif

            m_i += A;
            t_i = current_t;
            next_bolus_time += interval_time;
            c -= 1;
        endif

        decay_factor = max(0, (t_i + T - current_t)/T);
        m(k) = ( E^(1-p) + (m_i^(1-p) - E^(1-p)) * decay_factor )^(1/(1-p));

        if m(k) <= E && current_t > interval_time
            m(k) = E;
        endif
    endfor

    max_m = max(m);
endfunction

function str = fmt_comma(val)
    raw = sprintf('%.0f', round(val));
    str = regexprep(raw, '(\d)(?=(\d{3})+$)', '$1,');
endfunction

m_guess = 8533223481641951292102786241.88510;

for n = 1:N
    if n == 1
        inv_val(n) = inv_base;
        arr_val(n) = arr_base;
        max_arr_val(n) = 0;
    else
        arr_val(n) = arr_base + (spl_val(n-1) / 8.0);
        max_arr_val(n) = get_max_digestion(sim_mass, step, t_max, 58, 0.5, shape, arr_val(n), digest_arr, target);

        inv_val(n) = inv_base + (max_arr_val(n-1) - arr_base) + (3 * max_spl_val(n-1)) + (6 * cha_val(n-1));
    endif

    gun_val(n) = (32 * 15 * inv_val(n)) / 3000000.0;

    lower_bound = m_guess / 1e5;
    upper_bound = m_guess * 1e5;

    func = @(m) ( ((m * R * T_temp) / (d_mol * (gamma - 1))) * (1 - ((d_mol * P2 * V1) / (m * R * T_temp))^((gamma - 1)/gamma)) ) / (e_W * g * h) - inv_val(n);

    try
        m_sol = fzero(func, [lower_bound, upper_bound]);
        if isinf(m_sol) || isnan(m_sol)
            m_sol = fzero(func, [inv_val(n)/1e12, inv_val(n)*1e12]);
        endif
    catch
        m_sol = fzero(func, [inv_val(n)/1e15, inv_val(n)*1e15]);
    end_try_catch

    cha_val(n) = m_sol;
    m_guess = m_sol;

    pot_val(n) = 298.95833 + 3 * cha_val(n);
    spl_val(n) = pot_val(n) + gun_val(n);

    if n == 1
        arr_val(n) = arr_base + (spl_val(n) / 8.0);
        max_arr_val(n) = get_max_digestion(sim_mass, step, t_max, 58, 0.5, shape, arr_val(n), digest_arr, target);
    endif

    max_pot_val(n) = get_max_digestion(sim_mass, step, t_max, 64 * 1000, 1.6, shape, pot_val(n), digest_pot, target);
    max_spl_val(n) = get_max_digestion(sim_mass, step, t_max, 64 * 1000, 0.05, shape, 0.1 * spl_val(n), digest_pot, target);

    num_pot_val(n) = max_pot_val(n) / pot_val(n);
    num_spl_val(n) = max_spl_val(n) / spl_val(n);
    num_arr_val(n) = max_arr_val(n) / arr_val(n);

    fprintf('--- Iteration %3d ---\n', n);
    fprintf('  inv     = %s\n', fmt_comma(inv_val(n)));
    fprintf('  gun     = %s\n', fmt_comma(gun_val(n)));
    fprintf('  cha     = %s\n', fmt_comma(cha_val(n)));
    fprintf('  pot     = %s\n', fmt_comma(pot_val(n)));
    fprintf('  spl     = %s\n', fmt_comma(spl_val(n)));
    fprintf('  arr     = %s\n', fmt_comma(arr_val(n)));
    fprintf('  max_pot = %s\n', fmt_comma(max_pot_val(n)));
    fprintf('  max_spl = %s\n', fmt_comma(max_spl_val(n)));
    fprintf('  max_arr = %s\n', fmt_comma(max_arr_val(n)));
    fprintf('  num_pot = %.5f\n', num_pot_val(n));
    fprintf('  num_spl = %.5f\n', num_spl_val(n));
    fprintf('  num_arr = %.5f\n\n', num_arr_val(n));
endfor

fid = fopen('simulation_results.csv', 'w');
fprintf(fid, 'Iteration,inv,gun,cha,pot,spl,arr,max_pot,max_spl,max_arr,num_pot,num_spl,num_arr\n');
for n = 1:N
    fprintf(fid, '%d,%.0f,%.0f,%.0f,%.0f,%.0f,%.0f,%.0f,%.0f,%.0f,%.5f,%.5f,%.5f\n', ...
        n, round(inv_val(n)), round(gun_val(n)), round(cha_val(n)), ...
        round(pot_val(n)), round(spl_val(n)), round(arr_val(n)), ...
        round(max_pot_val(n)), round(max_spl_val(n)), round(max_arr_val(n)), ...
        num_pot_val(n), num_spl_val(n), num_arr_val(n));
endfor
fclose(fid);
fprintf('Results exported to simulation_results.csv\n');

iterations_vec = 1:N;
fine_vec = linspace(1, N, 300);

figure('Name', 'Iterative Simulation Variables', 'Position', [100, 100, 1600, 800]);

vars = {
    inv_val,     pot_val,     spl_val,     arr_val, ...
    gun_val,     max_pot_val, max_spl_val, max_arr_val, ...
    cha_val,     num_pot_val, num_spl_val, num_arr_val
};

titles = {
    'Inventory Mass', 'Potion', 'Splash Potion', 'Tipped Arrow', ...
    'Gunpowder', 'Max Potion Mass', 'Max Splash Mass', 'Max Arrow Mass', ...
    'Wind Charge', 'Potion Count Ratio', 'Splash Count Ratio', 'Arrow Count Ratio'
};

for i = 1:length(vars)
    subplot(3, 4, i);

    smooth_y = interp1(iterations_vec, vars{i}, fine_vec, 'pchip');

    semilogy(fine_vec, smooth_y, '-', 'LineWidth', 1.8);
    title(titles{i});
    xlabel('Iteration (n)');

    if i <= 8
        ylabel('Mass (kg)');
    else
        ylabel('Quantity');
    endif

    grid on;

    xlim([1, N]);
    y_data = vars{i};
    if min(y_data) > 0
        ymin = min(y_data) / 2;
        ymax = max(y_data) * 2;
        ylim([ymin, ymax]);
    endif
endfor
