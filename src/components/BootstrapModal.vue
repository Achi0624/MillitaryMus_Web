<template>
    <div :id="props.id" class="modal fade" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered" :class="props.dialogClass">
            <div class="modal-content custom-modal">
                <div class="modal-header custom-header" :class="props.headerClass">
                    <h5 class="modal-title custom-title">{{ props.title }}</h5>
                    <button type="button" class="btn-close custom-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body custom-body">
                    <slot name="body" />
                </div>
                <div class="modal-footer custom-footer">
                    <slot name="footer" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { defineProps, onMounted } from 'vue';

const props = defineProps({
    id: {
        required: true,
        type: String
    },
    title: {
        required: true,
        type: String
    },
    dialogClass: {
        type: String,
        default: ''
    },
    headerClass: {
        type: String,
        default: ''
    },
    onHidden: {
        type: Function,
        default: () => { }
    }
});

onMounted(() => {
    document.getElementById(props.id).addEventListener('hidden.bs.modal', () => {
        props.onHidden();
    });
});
</script>

<style scoped>
.custom-modal {
    border-radius: 15px;
    border: none;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    overflow: hidden;
}

.custom-header {
    background-color: #f8f9fa;
    border-bottom: 1px solid #e9ecef;
    padding: 1.25rem 1.5rem;
    border-top-left-radius: 15px;
    border-top-right-radius: 15px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
}

.custom-title {
    font-weight: 600;
    font-size: 1.125rem;
    color: #333;
    margin: 0;
    text-align: center;
}

.custom-close {
    background: none;
    border: none;
    font-size: 1.25rem;
    opacity: 0.6;
    transition: opacity 0.2s;
    position: absolute;
    right: 1.5rem;
    top: 50%;
    transform: translateY(-50%);
}

.custom-close:hover {
    opacity: 1;
}

.custom-body {
    padding: 1.5rem;
    font-size: 0.95rem;
    line-height: 1.5;
    color: #666;
    text-align: center;
}

.custom-footer {
    border-top: none;
    padding: 1rem 1.5rem 1.5rem;
    justify-content: center;
}

.custom-footer .btn {
    min-width: 120px;
    padding: 0.75rem 2rem;
    border-radius: 8px;
    font-weight: 500;
    font-size: 0.95rem;
}

.custom-footer .btn-primary {
    background-color: #6c757d;
    border-color: #6c757d;
}

.custom-footer .btn-primary:hover {
    background-color: #5a6268;
    border-color: #545b62;
}

/* 針對手機螢幕優化 */
@media (max-width: 576px) {
    .modal-dialog {
        margin: 1rem;
    }
    
    .custom-modal {
        border-radius: 12px;
    }
    
    .custom-header {
        padding: 1rem 1.25rem;
        border-top-left-radius: 12px;
        border-top-right-radius: 12px;
    }
    
    .custom-body {
        padding: 1.25rem;
        font-size: 0.9rem;
    }
    
    .custom-footer {
        padding: 0.75rem 1.25rem 1.25rem;
    }
}
</style>