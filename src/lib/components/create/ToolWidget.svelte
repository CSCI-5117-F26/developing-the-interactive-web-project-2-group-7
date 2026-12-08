<script lang="ts">
	let {label="ToolName", icon, value, group=$bindable(), name="tools"}: {label?: string; icon: string; value: string; group: string[]; name?: string} = $props()
	function toggle(e: Event) {
		const checked = (e.currentTarget as HTMLInputElement).checked;
		group = checked ? [...group, value] : group.filter((v) => v !== value);
	}
</script>

<label class="widget-container">
    <input type="checkbox" {name} {value} checked={group.includes(value)} onchange={toggle}>
    <div class="widget-content">
        <div class="widget-icon"><i class="fa-solid {icon}"></i></div>
        <div><p class="event-name">{label}</p></div>
    </div>
</label>

<style>
    .widget-container {
        position: relative;
        display: block;
        cursor: pointer;
    }
    .widget-content {
        height: 100%;
        box-sizing: border-box;
        text-align: center;
        justify-content: center;
        padding: 20px 8px 12px;
        background-color:var(--card);
        border-radius:var(--radius);
        box-shadow: 0 3px 12px rgb(35 77 81 / 8%);
        transition: background-color 0.15s ease, color 0.15s ease;
    }
    .widget-icon {
        font-size: 36px;
        color: var(--primary);
    }
    .event-name {
        margin: 8px 0 0;
        font-size: 15px;
        font-weight: 600;
    }
    .widget-container input {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
    }
    .widget-container input:checked + .widget-content{
        background-color:var(--foreground);
        color: var(--background);
    }
    .widget-container input:checked + .widget-content .widget-icon {
        color: var(--background);
    }
    .widget-container input:focus-visible + .widget-content {
        outline: 3px solid var(--ring);
        outline-offset: 2px;
    }

</style>
