<script lang=ts>
let {label="EventName", icon, group=$bindable(), name="event"} = $props()
</script>

<label class="widget-container">
    <input type="radio" {name} required>
    <div class="widget-content">
    <div style="font-size:300%;"><i class="fa-solid {icon}"></i></div>
    <div><p class="event-name">{label}</p></div>
    </div>
</label>

<style>
    .widget-content {
        text-align: center;
        justify-content: center;
        margin:5%;
        padding-top: 10%;
        padding-bottom: 10%;
        padding-left:5%;
        padding-right:5%;
        background-color:var(--card);
        border-radius:var(--radius);
    }
    .widget-container input {
        display: none;
    }
    .widget-container input:checked + .widget-content{
        background-color:var(--foreground);
        color: var(--background);
    }

</style>

