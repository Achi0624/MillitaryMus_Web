<template>
	<div>
		<canvas id="chart"></canvas>
	</div>
</template>

<script>
import Chart from 'chart.js/auto';

export default {
	name: 'LineChart',
	props: {
		data: Object,
		legendDisplay: Boolean,
		legendPosition: String,
		xBeginAtZero: Boolean,
		yBeginAtZero: Boolean
	},
	mounted() {
		let position = ('undefined' === typeof(this.legendPosition) ? 'top' : this.legendPosition);
		new Chart(document.getElementById('chart'), {
			type: 'line',
			data: this.data,
			options: {
				plugins: {
					legend: {
						display: !this.legendDisplay,
						position: position
					}
				},
				scales: {
					x: {
						beginAtZero: this.xBeginAtZero
					},
					y: {
						beginAtZero: this.yBeginAtZero
					}
				}
			}
		});
	}
}
</script>