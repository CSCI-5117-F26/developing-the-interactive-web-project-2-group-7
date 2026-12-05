<script lang=ts>
let {label="EventName", icon} = $props()
</script>

<div class="widget-container">
    <div style="font-size:300%;"><i class="fa-solid {icon}"></i></div>
    <div><p class="event-name">{label}</p></div>
</div>

<style>
    .widget-container {
        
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

</style>

