clear; clc;

mass = 0;                                       % mass at t=0
step = 1/20;                                    % step size (0.05s)
t_max = 600;                                     % max seconds
count = 64*10;                                     % total number of items
interval = 1.6;                                 % seconds between items

shape = 1.01;                                   % shape factor
bolus =154638.81;         % mass of each item
digest = 600;                                    % time to metabolize
target = 1E-6;                                  % extinction value

function plot_digestion(m0, dt, t_max, c, interval_time, p, A, T, E)
  t = 0:dt:t_max;                               % time vector
  m = zeros(size(t));                           % mass vector
  m_i = m0;                                     % mass at time of last eating event
  t_i = 0;                                      % timestamp of last eating event
  next_bolus_time = 0;                          % continuous time tracker for intervals

  for k = 1:length(t)
    current_t = t(k);

    if current_t >= next_bolus_time && c > 0
        if k > 1
            tau_before = max(0, (t_i + T - current_t)/T);
            m_i = (E^(1-p) + (m_i^(1-p) - E^(1-p)) * tau_before)^(1/(1-p));
        endif

        m_i += A;                               % add bolus
        t_i = current_t;                        % update last bolus time
        next_bolus_time += interval_time;       % schedule next drop
        c -= 1;
    endif

    decay_factor = max(0, (t_i + T - current_t)/T);
    m(k) = ( E^(1-p) + (m_i^(1-p) - E^(1-p)) * decay_factor )^(1/(1-p));

    if m(k) <= E && current_t > interval_time
      m(k) = E;
    endif
  endfor

  fprintf('Max mass: %.2f\n', max(m));

  figure;
  plot(t, m, 'linewidth', 2);
  xlabel('Time (s)');
  ylabel('Mass (lbm)');
  title('Terrarian Digestion');
  grid on;
endfunction

plot_digestion(mass, step, t_max, count, interval, shape, bolus, digest, target);
