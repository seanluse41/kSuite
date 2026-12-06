<script>
	import {
		ArrowRight,
		Check,
		Lightbulb,
		Lock,
		Scale,
		ScrollText,
		Server,
		Target,
		Users,
		Zap,
	} from 'lucide-svelte';

	// Thin adapter over lucide-svelte: data-driven sections pass icon names as
	// strings, so they're mapped to components here. New icons: add the lucide
	// component to this map.
	const icons = {
		arrow: ArrowRight,
		bolt: Zap,
		bulb: Lightbulb,
		check: Check,
		lock: Lock,
		scale: Scale,
		scroll: ScrollText,
		server: Server,
		target: Target,
		users: Users,
	};

	let { name, ...rest } = $props();
	const Cmp = $derived(icons[name]);
</script>

<Cmp {...rest} stroke-width="1.5" class="h-full w-full" aria-hidden="true" />
