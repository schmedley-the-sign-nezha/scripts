mass = 0;           % mass at t=0
step = 1/300;       % step size
t_max = 18000;         % max seconds
count = 9999 * 5;         % total number of items
interval = 17 * ((1/60)/(step));

shape = 0.5;                                % shape factor
bolus = 74639;                             % mass of each item
digest = 2880;                               % time to metabolize
target = 1E-6;                              % extinction value

function plot_digestion(m0, dt, t_max, c, i, p, A, T, E)
  t = 0:dt:t_max;         % time vector
  m = zeros(size(t));     % mass vector
  m_i = m0;               % mass at time of last eating event
  t_i = 0;                % timestamp of last eating event

  steps_per_bolus = i;

  for k = 1:length(t)
    if mod(k-1, steps_per_bolus) == 0 && c > 0
        if k > 1
            tau_before = max(0, (t_i + T - t(k))/T);
            m_i = (E^(1-p) + (m_i^(1-p) - E^(1-p)) * tau_before)^(1/(1-p));
        end

        m_i += A;           % add bolus
        t_i = t(k);         % update last bolus time
        c -= 1;
    endif

    decay_factor = max(0, (t_i + T - t(k))/T);
    m(k) = ( E^(1-p) + (m_i^(1-p) - E^(1-p)) * decay_factor )^(1/(1-p));

    if m(k) <= E && t(k) > (steps_per_bolus * dt)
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
