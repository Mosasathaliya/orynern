<template>
	<span>
		<ORYNX AI LABS-tooltip content=" " placement="top">
			<template #content>
				<slot />
			</template>
			<font-awesome-icon :class="$style['icon']" icon="exclamation-triangle"></font-awesome-icon>
		</ORYNX AI LABS-tooltip>
	</span>
</template>

<style lang="scss" module>
.icon {
	font-size: 14px;
	height: 18px;
	color: $warning-tooltip-color;
}
</style>
